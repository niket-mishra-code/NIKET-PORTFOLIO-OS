import { Router } from 'express';
import { loginAdmin, verifySession } from '../controllers/authController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/login', loginAdmin);
router.get('/verify', requireAuth, verifySession);

export default router;
