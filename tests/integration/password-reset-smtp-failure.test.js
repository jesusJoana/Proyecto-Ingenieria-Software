/**
 * HU-32, escenario «Fallo del servidor de correo»: con Express y refind_test, pero con un
 * correo falso que falla como lo haría un servidor SMTP caído. Solo borra sus propios usuarios.
 */
import { afterAll, describe, expect, test, vi } from 'vitest';
import { randomUUID } from 'node:crypto';
import argon2 from 'argon2';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { readConfig } from '../../src/config.js';

const failure = Object.assign(new Error('connect ECONNREFUSED 127.0.0.1:587'), { code: 'ECONNREFUSED' });
const mailer = {
  appUrl: 'http://localhost:3002',
  sendPasswordReset: vi.fn().mockRejectedValue(failure),
};
const { app, pool, close } = createApp(readConfig('test'), { mailer });
const emails = [];
const csrfOf = (html) => html.match(/name="_csrf" value="([a-f0-9]+)"/)[1];

async function createUser() {
  const email = `reset-smtp-${randomUUID()}@example.test`;
  emails.push(email);
  const hash = await argon2.hash('Contraseña antigua 1', { type: argon2.argon2id });
  await pool.query(
    `INSERT INTO users (username, first_name, last_name, email, password_hash)
     VALUES ($3, 'Ana', 'García', $1, $2)`,
    [email, hash, `smtp-${randomUUID().slice(0, 8)}`],
  );
  return email;
}

async function requestLink(email) {
  const agent = request.agent(app);
  const csrf = csrfOf((await agent.get('/recuperar-contrasena').expect(200)).text);
  return agent.post('/recuperar-contrasena').type('form').send({ email, _csrf: csrf });
}

afterAll(async () => {
  await pool.query('DELETE FROM users WHERE email = ANY($1)', [emails]);
  await close();
});

describe('HU-32: fallo del servidor de correo', () => {
  /** Para qué sirve: que un servidor SMTP caído no rompa la recuperación ni revele nada.
   * Qué comprueba: con el envío fallando, la respuesta es la misma que para un correo
   * inexistente, la página no muestra el error y el fallo queda anotado en la terminal. */
  test('responde igual y registra el fallo sin mostrarlo', async () => {
    const logged = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const registered = await requestLink(await createUser());
      const unknown = await requestLink(`nadie-${randomUUID()}@example.test`);

      expect(registered.status).toBe(200);
      expect(unknown.status).toBe(200);
      expect(registered.text).toContain('Si el correo está registrado, recibirás un enlace');
      const notice = (html) => html.match(/<div class="alert[^"]*"[^>]*>[^<]*<\/div>/)?.[0];
      expect(notice(registered.text)).toBe(notice(unknown.text));
      expect(registered.text).not.toContain('ECONNREFUSED');

      expect(mailer.sendPasswordReset).toHaveBeenCalledOnce();
      await vi.waitFor(() =>
        expect(logged).toHaveBeenCalledWith(
          'No se pudo enviar el correo de recuperación: connect ECONNREFUSED 127.0.0.1:587',
        ),
      );
    } finally {
      logged.mockRestore();
    }
  });
});
