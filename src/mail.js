/**
 * Envío de correos de ReFind (de momento, solo el de recuperación de contraseña).
 *
 * Dos modos, según MAIL_MODE en el .env:
 *   console (por defecto) -> el correo se escribe en la terminal del servidor.
 *                            Es lo que se usa en desarrollo y en las pruebas.
 *   smtp                  -> se envía de verdad con nodemailer al servidor de
 *                            correo indicado (SMTP_HOST, SMTP_PORT, SMTP_USER,
 *                            SMTP_PASS y MAIL_FROM).
 *
 * El enlace se construye con APP_URL (por defecto http://localhost:<PORT>),
 * nunca con la cabecera Host de la petición: un atacante podría falsearla para
 * que el correo auténtico llevara un enlace a su propia web.
 */
import nodemailer from 'nodemailer';

/**
 * Opciones de nodemailer para el servidor SMTP del .env. Las usan la aplicación
 * (createMailer) y la comprobación npm run check:mail, para que las dos se conecten igual.
 *   - Puerto 465: TLS desde el primer byte (secure).
 *   - Cualquier otro (587 por defecto): empieza sin cifrar y EXIGE pasar a TLS con
 *     STARTTLS antes de autenticarse (requireTLS); si no se puede, no se envía nada.
 */
export function smtpOptions(config) {
  const port = config.SMTP_PORT ?? 587;
  return {
    host: config.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: config.SMTP_USER ? { user: config.SMTP_USER, pass: config.SMTP_PASS } : undefined,
  };
}

export function createMailer(config, { log = console.log } = {}) {
  const appUrl = (config.APP_URL ?? `http://localhost:${config.PORT}`).replace(/\/+$/, '');
  const transport = config.MAIL_MODE === 'smtp' ? nodemailer.createTransport(smtpOptions(config)) : null;

  async function send({ to, subject, text }) {
    if (transport) return transport.sendMail({ from: config.MAIL_FROM, to, subject, text });
    log(
      [
        '',
        '----- Correo (modo console: no se envía) -----',
        `Para: ${to}`,
        `Asunto: ${subject}`,
        '',
        text,
        '-----------------------------------------------',
        '',
      ].join('\n'),
    );
  }

  return {
    appUrl,
    sendPasswordReset({ to, firstName, link }) {
      return send({
        to,
        subject: 'Restablecer tu contraseña de ReFind',
        text: [
          `Hola, ${firstName}:`,
          '',
          'Hemos recibido una solicitud para restablecer la contraseña de tu cuenta de ReFind.',
          'Para elegir una nueva, abre este enlace:',
          '',
          link,
          '',
          'El enlace vale durante 1 hora y solo se puede usar una vez.',
          'Si no has sido tú, ignora este correo: tu contraseña no cambiará.',
        ].join('\n'),
      });
    },
  };
}
