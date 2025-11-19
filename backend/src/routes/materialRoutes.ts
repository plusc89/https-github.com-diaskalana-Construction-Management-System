import { Router } from 'express';
import {
  createMaterial,
  getMaterialsByProject,
  updateMaterial,
  deleteMaterial,
} from '../controllers/materialController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.post('/', createMaterial);
router.get('/project/:projectId', getMaterialsByProject);
router.put('/:id', updateMaterial);
router.delete('/:id', deleteMaterial);

export default router;
