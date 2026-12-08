import pool from "../Config/Database.js";
export async function listPublishedPosts() {
 const r=await pool.query(`SELECT p.id,p.title,p.body,p.created_at,p.updated_at,u.full_name AS author FROM posts p LEFT JOIN users u ON u.id=p.created_by WHERE p.status='Published' ORDER BY p.created_at DESC LIMIT 100`); return r.rows;
}
export default {listPublishedPosts};
