import pool from "../Config/Database.js";
export async function getMyNotifications(req, res, next) {
  try {
    const r = await pool.query(
      `SELECT id,title,body,category,link,read_at,created_at FROM notifications WHERE user_id=$1 ORDER BY created_at DESC LIMIT 100`,
      [req.auth.sub],
    );
    res.json({
      notifications: r.rows,
      unreadCount: r.rows.filter((n) => !n.read_at).length,
    });
  } catch (e) {
    next(e);
  }
}
export async function markNotificationRead(req, res, next) {
  try {
    const r = await pool.query(
      `UPDATE notifications SET read_at=COALESCE(read_at,NOW()),updated_at=NOW() WHERE id=$1 AND user_id=$2 RETURNING id,read_at`,
      [req.params.id, req.auth.sub],
    );
    if (!r.rowCount)
      return res.status(404).json({ message: "Notification not found." });
    res.json({
      message: "Notification marked as read.",
      notification: r.rows[0],
    });
  } catch (e) {
    next(e);
  }
}
export async function markAllNotificationsRead(req, res, next) {
  try {
    await pool.query(
      `UPDATE notifications SET read_at=NOW(),updated_at=NOW() WHERE user_id=$1 AND read_at IS NULL`,
      [req.auth.sub],
    );
    res.json({ message: "All notifications marked as read." });
  } catch (e) {
    next(e);
  }
}
export async function getPreferences(req, res, next) {
  try {
    const r = await pool.query(
      `INSERT INTO notification_preferences(user_id) VALUES($1) ON CONFLICT(user_id) DO UPDATE SET user_id=EXCLUDED.user_id RETURNING account_updates,community_updates,email_notifications`,
      [req.auth.sub],
    );
    res.json({ preferences: r.rows[0] });
  } catch (e) {
    next(e);
  }
}
export async function updatePreferences(req, res, next) {
  try {
    const { accountUpdates, communityUpdates, emailNotifications } = req.body;
    const r = await pool.query(
      `INSERT INTO notification_preferences(user_id,account_updates,community_updates,email_notifications) VALUES($1,$2,$3,$4) ON CONFLICT(user_id) DO UPDATE SET account_updates=EXCLUDED.account_updates,community_updates=EXCLUDED.community_updates,email_notifications=EXCLUDED.email_notifications,updated_at=NOW() RETURNING account_updates,community_updates,email_notifications`,
      [
        req.auth.sub,
        accountUpdates !== false,
        communityUpdates !== false,
        emailNotifications !== false,
      ],
    );
    res.json({
      message: "Notification preferences saved.",
      preferences: r.rows[0],
    });
  } catch (e) {
    next(e);
  }
}
export async function sendNotification(req, res, next) {
  try {
    const { userId, title, body, category = "Account", link = null } = req.body;
    if (!title?.trim() || !body?.trim())
      return res
        .status(400)
        .json({ message: "Notification title and message are required." });
    if (userId) {
      const u = await pool.query("SELECT id FROM users WHERE id=$1", [userId]);
      if (!u.rowCount)
        return res.status(404).json({ message: "Member not found." });
      const r = await pool.query(
        `INSERT INTO notifications(user_id,title,body,category,link) SELECT u.id,$2,$3,$4,$5 FROM users u LEFT JOIN notification_preferences p ON p.user_id=u.id WHERE u.id=$1 AND (CASE WHEN $4='Community' THEN COALESCE(p.community_updates,TRUE) ELSE COALESCE(p.account_updates,TRUE) END) RETURNING *`,
        [userId, title.trim(), body.trim(), category, link],
      );
      return res
        .status(201)
        .json({
          message: r.rowCount
            ? "Notification sent."
            : "The member has disabled this notification category.",
          notification: r.rows[0] || null,
        });
    }
    const r = await pool.query(
      `INSERT INTO notifications(user_id,title,body,category,link) SELECT u.id,$1,$2,$3,$4 FROM users u LEFT JOIN notification_preferences p ON p.user_id=u.id WHERE CASE WHEN $3='Community' THEN COALESCE(p.community_updates,TRUE) ELSE COALESCE(p.account_updates,TRUE) END RETURNING id,user_id,title,body,category,created_at`,
      [title.trim(), body.trim(), category, link],
    );
    res
      .status(201)
      .json({
        message: "Notification sent to eligible members.",
        count: r.rowCount,
      });
  } catch (e) {
    next(e);
  }
}
