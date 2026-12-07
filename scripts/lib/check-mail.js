/**
 * Lógica de npm run check:mail: comprueba que el servidor SMTP del .env acepta la
 * conexión cifrada y el usuario y la contraseña, SIN enviar ningún correo (verify()).
 * Devuelve el código de salida (0 bien, 1 mal) y nunca escribe la contraseña.
 */
import nodemailer from 'nodemailer';
import { smtpOptions } from '../../src/mail.js';

/** Pista para cada error típico de nodemailer, según su código. */
function hintFor(error, { SMTP_HOST, SMTP_PORT }) {
  if (error.code === 'EAUTH' || [534, 535].includes(error.responseCode)) {
    return 'El servidor ha rechazado el usuario o la contraseña. Revisa SMTP_USER y que SMTP_PASS sea la contraseña de aplicación de 16 letras, sin espacios (no la contraseña de la cuenta).';
  }
  if (['ETIMEDOUT', 'ECONNREFUSED', 'ECONNECTION', 'ESOCKET'].includes(error.code)) {
    return `No se ha podido conectar con ${SMTP_HOST}:${SMTP_PORT}. Puede que la red bloquee el puerto ${SMTP_PORT} (pasa en algunas wifis con el 587): prueba desde otra red.`;
  }
  if (error.code === 'EDNS' || error.code === 'ENOTFOUND') {
    return `No se encuentra el servidor ${SMTP_HOST}: revisa SMTP_HOST.`;
  }
  return 'Error no previsto: revisa el bloque de correo del .env.';
}

export async function checkMail(
  config,
  { createTransport = nodemailer.createTransport, log = console.log, error = console.error } = {},
) {
  if (config.MAIL_MODE !== 'smtp') {
    log('MAIL_MODE no es smtp (modo console): el correo se escribe en la terminal y no hay servidor que comprobar.');
    return 0;
  }
  const options = smtpOptions(config);
  const { port } = options;
  const hide = (text) => (config.SMTP_PASS ? String(text).replaceAll(config.SMTP_PASS, '***') : String(text));
  try {
    // Las mismas opciones que usa la aplicación, más límites de espera para no quedarse colgado.
    const transport = createTransport({
      ...options,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 10_000,
    });
    await transport.verify();
    log(`OK: ${config.SMTP_HOST}:${port} acepta la conexión cifrada y el usuario ${config.SMTP_USER ?? '(sin usuario)'}. No se ha enviado ningún correo.`);
    return 0;
  } catch (failure) {
    error(hide(`Fallo: ${failure.message}`));
    error(hide(hintFor(failure, { ...config, SMTP_PORT: port })));
    return 1;
  }
}
