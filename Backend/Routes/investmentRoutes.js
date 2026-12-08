import { Router } from "express";
import authenticate from "../Middleware/Authentication.js";
import { requireAdmin } from "../Middleware/Authorization.js";
import {
  getMyInvestments,
  getAllInvestments,
  createInvestment,
  updateInvestment,
} from "../Controller/investmentController.js";
const router = Router();
router.get("/", authenticate, getMyInvestments);
router.get("/admin/all", requireAdmin, getAllInvestments);
router.post("/admin", requireAdmin, createInvestment);
router.patch("/admin/:id", requireAdmin, updateInvestment);
export default router;
