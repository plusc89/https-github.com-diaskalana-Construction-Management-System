import { Router } from 'express';
import {
  createBudgetItem,
  getBudgetByProject,
  updateBudgetItem,
  deleteBudgetItem,
} from '../controllers/budgetController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.post('/', createBudgetItem);
router.get('/project/:projectId', getBudgetByProject);
router.put('/:id', updateBudgetItem);
router.delete('/:id', deleteBudgetItem);

export default router;
