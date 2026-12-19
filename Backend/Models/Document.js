import pool from "../Config/Database.js";
export async function listMemberDocuments(userId) {
  const r = await pool.query(
    `SELECT id,name,document_type,description,file_url,cloudinary_public_id,status,review_note,created_at,updated_at FROM documents WHERE user_id=$1 ORDER BY created_at DESC`,
    [userId],
  );
  return r.rows;
}
export async function createDocument({
  userId,
  name,
  type,
  description,
  url,
  uploadedBy = "Member",
}) {
  const r = await pool.query(
    `INSERT INTO documents(user_id,name,document_type,description,file_url,cloudinary_public_id,status,uploaded_by) VALUES($1,$2,$3,$4,$5,$5,'Submitted',$6) RETURNING id,name,document_type,description,file_url,cloudinary_public_id,status,created_at`,
    [userId, name, type, description || null, url, uploadedBy],
  );
  return r.rows[0];
}
export default { listMemberDocuments, createDocument };
