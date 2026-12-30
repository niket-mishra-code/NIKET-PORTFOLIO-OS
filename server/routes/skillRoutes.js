import { Router } from 'express';
import {
  createSkill,
  deleteSkill,
  getSkillById,
  getSkills,
  updateSkill,
} from '../controllers/skillController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getSkills);
router.get('/:id', getSkillById);
router.post('/', requireAuth, createSkill);
router.put('/:id', requireAuth, updateSkill);
router.delete('/:id', requireAuth, deleteSkill);

export default router;
