import { Router } from "express";
import authenticate from "../Middleware/Authentication.js";
import { requireAdmin } from "../Middleware/Authorization.js";
import {
  listPosts,
  listAdminPosts,
  createPost,
  updatePost,
  deletePost,
} from "../Controller/postController.js";
const router = Router();
router.get("/", authenticate, listPosts);
router.get("/admin/all", requireAdmin, listAdminPosts);
router.post("/admin", requireAdmin, createPost);
router.patch("/admin/:id", requireAdmin, updatePost);
router.delete("/admin/:id", requireAdmin, deletePost);
export default router;
