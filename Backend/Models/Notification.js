import pool from "../Config/Database.js";
export async function listNotifications(userId) {
  const r = await pool.query(
    `SELECT id,title,body,category,link,read_at,created_at FROM notifications WHERE user_id=$1 ORDER BY created_at DESC LIMIT 100`,
    [userId],
  );
  return r.rows;
}
export default { listNotifications };
