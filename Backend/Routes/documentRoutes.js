import { Router } from "express";
import authenticate from "../Middleware/Authentication.js";
import { requireAdmin, requirePermission } from "../Middleware/Authorization.js";
import { getMyDocuments, uploadMyDocument, getAllDocuments, uploadForMember, reviewDocument } from "../Controller/documentController.js";

const router = Router();
router.get("/", authenticate, getMyDocuments);
router.post("/", authenticate, uploadMyDocument);
router.get("/admin/all", requireAdmin, requirePermission("documents.read"), getAllDocuments);
router.post("/admin/member/:userId", requireAdmin, requirePermission("documents.upload"), uploadForMember);
router.patch("/admin/:id/review", requireAdmin, requirePermission("documents.review"), reviewDocument);
export default router;
