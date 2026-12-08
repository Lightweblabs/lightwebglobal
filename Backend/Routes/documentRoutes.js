import {Router} from "express";
import authenticate from "../Middleware/Authentication.js";
import {requireAdmin} from "../Middleware/Authorization.js";
import {getMyDocuments,uploadMyDocument,getAllDocuments,uploadForMember,reviewDocument} from "../Controller/documentController.js";
const router=Router();router.get("/",authenticate,getMyDocuments);router.post("/",authenticate,uploadMyDocument);
router.get("/admin/all",requireAdmin,getAllDocuments);router.post("/admin/member/:userId",requireAdmin,uploadForMember);router.patch("/admin/:id/review",requireAdmin,reviewDocument);export default router;
