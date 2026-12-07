/**
 * Comprobación del correo: npm.cmd run check:mail [development|test|e2e] (por defecto development).
 * Lee el .env del entorno con la misma validación que la aplicación y, si MAIL_MODE=smtp,
 * se conecta al servidor, cifra la conexión y se identifica, sin enviar ningún correo.
 * Salida 0 si todo va bien o si el modo es console; salida 1 si falla.
 */
import { readConfig } from '../src/config.js';
import { checkMail } from './lib/check-mail.js';

const mode = process.argv[2] ?? 'development';
try {
  process.exitCode = await checkMail(readConfig(mode));
} catch (failure) {
  console.error(failure.message);
  process.exitCode = 1;
}
