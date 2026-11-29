/** Solo mensajes de las raíces creadas por la propia prueba. */
export async function cleanupForum(pool, roots) {
  if (!roots.length) return;
  await pool.query(
    "DELETE FROM wall_messages WHERE id=ANY($1::bigint[]) OR root_id=ANY($1::bigint[])",
    [roots],
  );
}
