import { Router } from 'express';
import {
  createProfile,
  deleteProfile,
  getProfile,
  updateProfile,
} from '../controllers/profileController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getProfile);
router.post('/', requireAuth, createProfile);
router.put('/', requireAuth, updateProfile);
router.put('/:id', requireAuth, updateProfile);
router.delete('/', requireAuth, deleteProfile);
router.delete('/:id', requireAuth, deleteProfile);

export default router;
