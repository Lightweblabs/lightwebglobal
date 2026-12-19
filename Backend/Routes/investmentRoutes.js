import { Router } from "express";
import authenticate from "../Middleware/Authentication.js";
import { requireAdmin, requirePermission } from "../Middleware/Authorization.js";
import { getMyInvestments, getAllInvestments, createInvestment, updateInvestment } from "../Controller/investmentController.js";

const router = Router();
router.get("/", authenticate, getMyInvestments);
router.get("/admin/all", requireAdmin, requirePermission("investments.read"), getAllInvestments);
router.post("/admin", requireAdmin, requirePermission("investments.create"), createInvestment);
router.patch("/admin/:id", requireAdmin, requirePermission("investments.update"), updateInvestment);
export default router;
