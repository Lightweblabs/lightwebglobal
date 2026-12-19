import pool from "../Config/Database.js";
export async function findStaffByEmail(email) {
  const result = await pool.query("SELECT * FROM staff WHERE email=$1", [
    String(email).toLowerCase().trim(),
  ]);
  return result.rows[0] || null;
}
export default { findStaffByEmail };
