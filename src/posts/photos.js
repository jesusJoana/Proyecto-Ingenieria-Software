/**
 * Foto privada opcional del hallazgo, aislada por entorno:
 * multer en memoria (5 MB, hasta cinco fotos, JPG/PNG/WebP), comprobación y
 * conversión con sharp y nombre aleatorio .webp.
 */
import { mkdir, unlink, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import multer from "multer";
import sharp from "sharp";

export const PHOTO_MAX_COUNT = 5;
export const PHOTO_MAX_BYTES = 5 * 1024 * 1024;
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_PIXELS = 20_000_000;

export function photoDirectory(mode) {
  if (!["development", "test", "e2e"].includes(mode))
    throw new Error("Entorno de fotografías no válido.");
  return fileURLToPath(
    new URL(`../../storage/environments/${mode}/posts/`, import.meta.url),
  );
}
export function photoPath(key, mode) {
  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(key)
  )
    throw invalidPhoto();
  return path.join(photoDirectory(mode), `${key}.webp`);
}

function invalidPhoto() {
  return Object.assign(new Error("Formato de imagen no admitido."), {
    code: "INVALID_PHOTO",
  });
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: PHOTO_MAX_BYTES, files: PHOTO_MAX_COUNT },
  fileFilter(req, file, callback) {
    if (PHOTO_TYPES.includes(file.mimetype)) return callback(null, true);
    return callback(invalidPhoto());
  },
}).array("photo", PHOTO_MAX_COUNT);

/**
 * Lee el formulario multipart. Los errores de la foto no cortan la petición:
 * se guardan en req.photoError para mostrarlos en el formulario junto al resto.
 */
export function parsePhoto(req, res, next) {
  upload(req, res, (error) => {
    if (!error) return next();
    if (error instanceof multer.MulterError) {
      req.photoError =
        error.code === "LIMIT_FILE_SIZE"
          ? "La foto debe ocupar como máximo 5 MB."
          : "Solo puedes subir hasta cinco fotos.";
      return next();
    }
    if (error.code === "INVALID_PHOTO") {
      req.photoError = "Sube una imagen JPG, PNG o WebP.";
      return next();
    }
    return next(error);
  });
}

/** Comprueba que el archivo es una imagen real y la guarda como WebP. */
export async function savePhoto(file, mode) {
  let image;
  try {
    image = await sharp(file.buffer, {
      limitInputPixels: MAX_PIXELS,
    }).metadata();
  } catch {
    throw invalidPhoto();
  }
  if (!["jpeg", "png", "webp"].includes(image.format)) throw invalidPhoto();
  const key = randomUUID();
  let contents;
  try {
    contents = await sharp(file.buffer, { limitInputPixels: MAX_PIXELS })
      .rotate()
      .resize(1200, 1200, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
  } catch {
    throw invalidPhoto();
  }
  await mkdir(photoDirectory(mode), { recursive: true });
  await writeFile(photoPath(key, mode), contents, { flag: "wx" });
  return key;
}

export async function removePhoto(key, mode) {
  if (!key) return;
  try {
    await unlink(photoPath(key, mode));
  } catch (error) {
    if (error.code !== "ENOENT") console.error(error);
  }
}

/** Guarda todo el lote o retira los archivos nuevos si alguno falla. */
export async function savePhotos(files = [], mode) {
  const keys = [];
  try {
    for (const file of files) keys.push(await savePhoto(file, mode));
    return keys;
  } catch (error) {
    await Promise.all(keys.map((key) => removePhoto(key, mode)));
    throw error;
  }
}
