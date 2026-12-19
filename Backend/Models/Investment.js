import pool from "../Config/Database.js";
export async function listMemberInvestments(userId) {
  const r = await pool.query(
    `SELECT id,reference,investment_type,description,amount,currency,status,start_date,maturity_date,created_at,updated_at FROM investments WHERE user_id=$1 ORDER BY created_at DESC`,
    [userId],
  );
  return r.rows;
}
export default { listMemberInvestments };
