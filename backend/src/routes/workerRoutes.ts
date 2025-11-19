import { Router } from 'express';
import {
  getWorkers,
  assignWorkerToProject,
  removeWorkerFromProject,
  getWorkersByProject,
} from '../controllers/workerController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/', getWorkers);
router.post('/assign', assignWorkerToProject);
router.delete('/:projectId/:workerId', removeWorkerFromProject);
router.get('/project/:projectId', getWorkersByProject);

export default router;
