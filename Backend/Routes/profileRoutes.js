import { Router } from "express";
import authenticate from "../Middleware/Authentication.js";
import { getProfile, updateProfile } from "../Controller/profileController.js";
const router = Router();
router.use(authenticate);
router.get("/", getProfile);
router.put("/", updateProfile);
export default router;
