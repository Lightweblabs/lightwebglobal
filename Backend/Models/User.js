// The users table is created and migrated centrally by Config/Database.js.
// Keep this module as a small query layer for future controller use.
import pool from "../Config/Database.js";
export async function findUserByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email=$1", [String(email).toLowerCase().trim()]);
  return result.rows[0] || null;
}
export async function findUserById(id) {
  const result = await pool.query("SELECT * FROM users WHERE id=$1", [id]);
  return result.rows[0] || null;
}
export default { findUserByEmail, findUserById };
