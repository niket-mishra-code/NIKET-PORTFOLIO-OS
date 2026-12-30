import { Router } from 'express';
import {
  createEducation,
  deleteEducation,
  getEducation,
  getEducationById,
  updateEducation,
} from '../controllers/educationController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getEducation);
router.get('/:id', getEducationById);
router.post('/', requireAuth, createEducation);
router.put('/:id', requireAuth, updateEducation);
router.delete('/:id', requireAuth, deleteEducation);

export default router;
