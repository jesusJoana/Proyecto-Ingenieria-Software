/**
 * Comprobación de la configuración del correo (npm run check:mail): sin servidor de correo real.
 * El transporte de nodemailer se sustituye por uno falso que se pasa como dependencia.
 */
import { describe, expect, test, vi } from 'vitest';
import { checkMail } from '../../scripts/lib/check-mail.js';

const smtp = {
  MAIL_MODE: 'smtp',
  SMTP_HOST: 'smtp.example.test',
  SMTP_PORT: 587,
  SMTP_USER: 'refind@example.test',
  SMTP_PASS: 'clave-ficticia-smtp',
  MAIL_FROM: 'ReFind <refind@example.test>',
};

/** Ejecuta checkMail con un transporte falso y devuelve el código de salida y todo lo escrito. */
async function run(config, verify = vi.fn().mockResolvedValue(true)) {
  const createTransport = vi.fn().mockReturnValue({ verify });
  const lines = [];
  const write = (text) => lines.push(String(text));
  const code = await checkMail(config, { createTransport, log: write, error: write });
  return { code, output: lines.join('\n'), createTransport, verify };
}

describe('npm run check:mail', () => {
  /** Para qué sirve: que quien no ha configurado el correo sepa que no hay nada que comprobar.
   * Qué comprueba: sin modo smtp no se conecta a ningún servidor y termina sin error. */
  test.each([[{}], [{ MAIL_MODE: 'console' }]])('en modo console no se conecta (%j)', async (config) => {
    const { code, output, createTransport } = await run(config);
    expect(code).toBe(0);
    expect(createTransport).not.toHaveBeenCalled();
    expect(output).toMatch(/console/);
  });

  /** Para qué sirve: comprobar en segundos que el servidor acepta la conexión y la contraseña.
   * Qué comprueba: conecta con los datos del .env, exige STARTTLS en el 587, llama a verify
   * (que no envía ningún correo) e informa del servidor y del usuario. */
  test('con una configuración correcta informa de que Gmail la acepta', async () => {
    const { code, output, createTransport, verify } = await run(smtp);
    expect(code).toBe(0);
    expect(createTransport.mock.calls[0][0]).toMatchObject({
      host: 'smtp.example.test',
      port: 587,
      secure: false,
      requireTLS: true,
      auth: { user: 'refind@example.test', pass: 'clave-ficticia-smtp' },
    });
    expect(verify).toHaveBeenCalledOnce();
    expect(output).toMatch(/OK/);
    expect(output).toContain('smtp.example.test:587');
    expect(output).toContain('refind@example.test');
  });

  /** Para qué sirve: que un compañero sepa qué corregir sin adivinar.
   * Qué comprueba: ante cada error típico termina con código 1 y da una pista concreta. */
  test.each([
    [Object.assign(new Error('Invalid login: 535-5.7.8'), { code: 'EAUTH', responseCode: 535 }), /contraseña de aplicación/i],
    [Object.assign(new Error('Connection timeout'), { code: 'ETIMEDOUT' }), /587/],
    [Object.assign(new Error('connect ECONNREFUSED'), { code: 'ECONNREFUSED' }), /587/],
    [Object.assign(new Error('getaddrinfo ENOTFOUND'), { code: 'EDNS' }), /SMTP_HOST/],
  ])('ante %s da una pista y falla', async (failure, hint) => {
    const { code, output } = await run(smtp, vi.fn().mockRejectedValue(failure));
    expect(code).toBe(1);
    expect(output).toMatch(hint);
  });

  /** Para qué sirve: poder pegar la salida en una evidencia o en el grupo sin filtrar secretos.
   * Qué comprueba: la contraseña no aparece nunca, ni aunque el error del servidor la repita. */
  test('nunca muestra la contraseña', async () => {
    const leaky = Object.assign(new Error('rechazada clave-ficticia-smtp'), { code: 'EAUTH' });
    for (const verify of [vi.fn().mockResolvedValue(true), vi.fn().mockRejectedValue(leaky)]) {
      const { output } = await run(smtp, verify);
      expect(output).not.toContain('clave-ficticia-smtp');
    }
  });
});
