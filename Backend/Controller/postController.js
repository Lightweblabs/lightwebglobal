import pool from "../Config/Database.js";
export async function listPosts(_req, res, next) {
  try {
    const r = await pool.query(
      `SELECT p.id,p.title,p.body,p.created_at,p.updated_at,u.full_name AS author FROM posts p LEFT JOIN users u ON u.id=p.created_by WHERE p.status='Published' ORDER BY p.created_at DESC LIMIT 100`,
    );
    res.json({ posts: r.rows });
  } catch (e) {
    next(e);
  }
}
export async function listAdminPosts(_req, res, next) {
  try {
    const r = await pool.query(
      `SELECT p.id,p.title,p.body,p.status,p.created_at,p.updated_at,p.created_by,u.full_name AS author FROM posts p LEFT JOIN users u ON u.id=p.created_by ORDER BY p.created_at DESC LIMIT 200`,
    );
    res.json({ posts: r.rows });
  } catch (e) {
    next(e);
  }
}
export async function createPost(req, res, next) {
  try {
    const { title, body } = req.body;
    if (!title?.trim() || !body?.trim())
      return res
        .status(400)
        .json({ message: "Title and post content are required." });
    const r = await pool.query(
      `INSERT INTO posts(title,body,created_by,status) VALUES($1,$2,$3,'Published') RETURNING id,title,body,status,created_at`,
      [title.trim(), body.trim(), req.auth.sub],
    );
    res
      .status(201)
      .json({ message: "Community post published.", post: r.rows[0] });
  } catch (e) {
    next(e);
  }
}
export async function updatePost(req, res, next) {
  try {
    const { title, body, status } = req.body;
    if (
      status !== undefined &&
      !["Published", "Draft", "Archived"].includes(status)
    )
      return res.status(400).json({ message: "Invalid post status." });
    const r = await pool.query(
      `UPDATE posts SET title=COALESCE($1,title),body=COALESCE($2,body),status=COALESCE($3,status),updated_at=NOW() WHERE id=$4 RETURNING id,title,body,status,created_at,updated_at`,
      [
        title?.trim() || null,
        body?.trim() || null,
        status || null,
        req.params.id,
      ],
    );
    if (!r.rowCount)
      return res.status(404).json({ message: "Post not found." });
    res.json({ message: "Post updated.", post: r.rows[0] });
  } catch (e) {
    next(e);
  }
}
export async function deletePost(req, res, next) {
  try {
    const r = await pool.query("DELETE FROM posts WHERE id=$1 RETURNING id", [
      req.params.id,
    ]);
    if (!r.rowCount)
      return res.status(404).json({ message: "Post not found." });
    res.json({ message: "Post deleted." });
  } catch (e) {
    next(e);
  }
}
