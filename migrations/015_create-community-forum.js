/** FOR: conserva el muro existente y añade conversaciones y votos de mensajes. */
export const up = (pgm) =>
  pgm.sql(`
ALTER TABLE wall_messages
  ALTER COLUMN body DROP NOT NULL,
  ADD COLUMN root_id bigint REFERENCES wall_messages(id),
  ADD COLUMN reply_to_id bigint REFERENCES wall_messages(id),
  ADD COLUMN deleted_at timestamptz,
  ADD COLUMN edited_at timestamptz,
  ADD COLUMN revision integer NOT NULL DEFAULT 1 CHECK (revision > 0),
  ADD COLUMN request_key uuid,
  ADD CONSTRAINT forum_request_unique UNIQUE(author_id,request_key),
  ADD CONSTRAINT forum_thread CHECK ((root_id IS NULL AND reply_to_id IS NULL) OR
    (root_id IS NOT NULL AND reply_to_id IS NOT NULL AND root_id < id AND reply_to_id < id)),
  ADD CONSTRAINT forum_deleted_body CHECK (
    (deleted_at IS NULL AND body IS NOT NULL) OR (deleted_at IS NOT NULL AND body IS NULL));
-- Las filas históricas se conservan; toda escritura nueva cumple el límite FOR.
ALTER TABLE wall_messages ADD CONSTRAINT forum_body_length
  CHECK (body IS NULL OR (length(body) BETWEEN 1 AND 2000 AND btrim(body) <> '')) NOT VALID;
CREATE INDEX forum_roots_idx ON wall_messages(id DESC) WHERE root_id IS NULL;
CREATE INDEX forum_replies_idx ON wall_messages(root_id,id);
CREATE TABLE forum_votes (
  message_id bigint NOT NULL REFERENCES wall_messages(id) ON DELETE CASCADE,
  user_id bigint NOT NULL REFERENCES users(id),
  value smallint NOT NULL CHECK(value IN (-1,1)),
  PRIMARY KEY(message_id,user_id)
);
CREATE FUNCTION validate_forum_thread() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE parent wall_messages; root wall_messages;
BEGIN
  IF TG_OP='UPDATE' AND (NEW.author_id,NEW.root_id,NEW.reply_to_id,NEW.request_key,NEW.created_at)
    IS DISTINCT FROM (OLD.author_id,OLD.root_id,OLD.reply_to_id,OLD.request_key,OLD.created_at) THEN
    RAISE EXCEPTION 'Autoría y conversación inmutables' USING ERRCODE='23514';
  END IF;
  IF TG_OP='INSERT' AND NEW.root_id IS NOT NULL THEN
    SELECT * INTO root FROM wall_messages WHERE id=NEW.root_id FOR UPDATE;
    SELECT * INTO parent FROM wall_messages WHERE id=NEW.reply_to_id FOR UPDATE;
    IF root.id IS NULL OR root.root_id IS NOT NULL OR parent.id IS NULL OR
       COALESCE(parent.root_id,parent.id)<>root.id OR parent.deleted_at IS NOT NULL THEN
      RAISE EXCEPTION 'Respuesta no válida' USING ERRCODE='23514';
    END IF;
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER forum_thread_guard BEFORE INSERT OR UPDATE ON wall_messages
  FOR EACH ROW EXECUTE FUNCTION validate_forum_thread();
ALTER TABLE notifications ALTER COLUMN event_id DROP NOT NULL;
ALTER TABLE notifications ADD COLUMN forum_message_id bigint REFERENCES wall_messages(id) ON DELETE CASCADE;
ALTER TABLE notifications ADD CONSTRAINT notification_source
  CHECK ((event_id IS NOT NULL)::integer + (forum_message_id IS NOT NULL)::integer = 1);
CREATE UNIQUE INDEX notifications_forum_unique ON notifications(recipient_id,forum_message_id)
  WHERE forum_message_id IS NOT NULL;
`);
export const down = () => {
  throw new Error("Usar el reinicio local documentado.");
};
