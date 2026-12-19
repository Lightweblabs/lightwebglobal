import { Router } from "express";
import authenticate from "../Middleware/Authentication.js";
import { requireAdmin, requirePermission } from "../Middleware/Authorization.js";
import { getMyNotifications, markNotificationRead, markAllNotificationsRead, getPreferences, updatePreferences, sendNotification } from "../Controller/notificationController.js";

const router = Router();
router.get("/", authenticate, getMyNotifications);
router.patch("/read-all", authenticate, markAllNotificationsRead);
router.patch("/:id/read", authenticate, markNotificationRead);
router.get("/preferences", authenticate, getPreferences);
router.put("/preferences", authenticate, updatePreferences);
router.post("/admin/send", requireAdmin, requirePermission("notifications.send"), sendNotification);
export default router;
