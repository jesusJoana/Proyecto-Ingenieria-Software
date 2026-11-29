/** Galería privada; conserva la fotografía y las versiones anteriores. */
export const up = (pgm) => pgm.sql(`
  ALTER TABLE found_object_private ADD COLUMN photo_keys uuid[] NOT NULL DEFAULT '{}',
    ADD CONSTRAINT found_photos_limit CHECK (cardinality(photo_keys)<=5);
  UPDATE found_object_private SET photo_keys=ARRAY[photo_key] WHERE photo_key IS NOT NULL;
`);
export const down = () => { throw new Error("No se elimina una galería con fotografías guardadas."); };
