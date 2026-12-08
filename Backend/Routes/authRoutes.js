import { Router } from 'express';
import { register, verifyEmail, login, me } from '../Controller/authController.js';
import authenticate from '../Middleware/Authentication.js';
const router = Router();
router.post('/register', register);
router.post('/verify-email', verifyEmail);
router.post('/login', login);
router.get('/me', authenticate, me);
export default router;
