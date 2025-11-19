import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import prisma from '../config/database';

export const getWorkers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const workers = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        createdAt: true,
      },
      orderBy: {
        name: 'asc',
      },
    });

    res.json(workers);
  } catch (error) {
    console.error('Get workers error:', error);
    res.status(500).json({ error: 'Failed to fetch workers' });
  }
};

export const assignWorkerToProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { projectId, workerId, role } = req.body;

    // Check if worker is already assigned
    const existing = await prisma.projectWorker.findUnique({
      where: {
        projectId_workerId: {
          projectId,
          workerId,
        },
      },
    });

    if (existing) {
      res.status(400).json({ error: 'Worker already assigned to this project' });
      return;
    }

    const assignment = await prisma.projectWorker.create({
      data: {
        projectId,
        workerId,
        role,
      },
      include: {
        worker: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });

    res.status(201).json(assignment);
  } catch (error) {
    console.error('Assign worker error:', error);
    res.status(500).json({ error: 'Failed to assign worker' });
  }
};

export const removeWorkerFromProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { projectId, workerId } = req.params;

    await prisma.projectWorker.delete({
      where: {
        projectId_workerId: {
          projectId,
          workerId,
        },
      },
    });

    res.json({ message: 'Worker removed from project successfully' });
  } catch (error) {
    console.error('Remove worker error:', error);
    res.status(500).json({ error: 'Failed to remove worker' });
  }
};

export const getWorkersByProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { projectId } = req.params;

    const workers = await prisma.projectWorker.findMany({
      where: { projectId },
      include: {
        worker: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            phone: true,
          },
        },
      },
    });

    res.json(workers);
  } catch (error) {
    console.error('Get project workers error:', error);
    res.status(500).json({ error: 'Failed to fetch project workers' });
  }
};
