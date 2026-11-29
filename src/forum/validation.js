export class ForumError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
export function id(value) {
  if (
    typeof value !== "string" ||
    !/^[1-9]\d{0,18}$/.test(value) ||
    BigInt(value) > 9223372036854775807n
  )
    throw new ForumError(400, "Referencia del foro no válida.");
  return value;
}
export function body(value) {
  if (typeof value !== "string" || !value.trim() || value.length > 2000)
    throw new ForumError(
      422,
      "Escribe entre 1 y 2.000 caracteres; el mensaje no puede estar vacío.",
    );
  return value.trim();
}
export function vote(value) {
  if (!["-1", "0", "1"].includes(value))
    throw new ForumError(422, "Valoración no válida.");
  return Number(value);
}
export function revision(value) {
  if (typeof value !== "string" || !/^[1-9]\d{0,8}$/.test(value))
    throw new ForumError(422, "Versión del mensaje no válida.");
  return Number(value);
}
export function requestKey(value) {
  if (
    typeof value !== "string" ||
    !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(value)
  )
    throw new ForumError(422, "Vuelve a abrir el formulario.");
  return value;
}
