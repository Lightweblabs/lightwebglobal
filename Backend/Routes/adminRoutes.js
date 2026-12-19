import { Router } from "express";
import {
  adminLogin, verifyAdminOtp, staffLogin, verifyStaffEmail,
  createStaff, listStaff, updateStaffApproval, updateStaffStatus, updateStaffRole, listAuditLog,
} from "../Controller/adminController.js";
import { requireAdmin, requirePermission } from "../Middleware/Authorization.js";

const router = Router();
router.post("/login", adminLogin);
router.post("/verify-otp", verifyAdminOtp);
router.post("/staff/login", staffLogin);
router.post("/staff/verify-email", verifyStaffEmail);
router.use(requireAdmin);
router.get("/session", (req, res) => res.json({
  user: {
    id: req.auth.sub,
    role: req.auth.role,
    permissions: req.auth.permissions,
    fullName: req.auth.fullName || "",
    email: req.auth.email || "",
  },
}));
router.get("/staff", requirePermission("staff.manage"), listStaff);
router.post("/staff", requirePermission("staff.manage"), createStaff);
router.patch("/staff/:id/approval", requirePermission("staff.manage"), updateStaffApproval);
router.patch("/staff/:id/status", requirePermission("staff.manage"), updateStaffStatus);
router.patch("/staff/:id/role", requirePermission("staff.manage"), updateStaffRole);
router.get("/audit", requirePermission("audit.read"), listAuditLog);
export default router;
