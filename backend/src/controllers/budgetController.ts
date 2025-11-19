import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import prisma from '../config/database';

export const createBudgetItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { projectId, category, description, estimatedCost, actualCost } = req.body;

    const budgetItem = await prisma.budgetItem.create({
      data: {
        projectId,
        category,
        description,
        estimatedCost: parseFloat(estimatedCost),
        actualCost: actualCost ? parseFloat(actualCost) : null,
      },
    });

    res.status(201).json(budgetItem);
  } catch (error) {
    console.error('Create budget item error:', error);
    res.status(500).json({ error: 'Failed to create budget item' });
  }
};

export const getBudgetByProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { projectId } = req.params;

    const budgetItems = await prisma.budgetItem.findMany({
      where: { projectId },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Calculate summary
    const summary = budgetItems.reduce(
      (acc, item) => ({
        totalEstimated: acc.totalEstimated + item.estimatedCost,
        totalActual: acc.totalActual + (item.actualCost || 0),
      }),
      { totalEstimated: 0, totalActual: 0 }
    );

    res.json({ items: budgetItems, summary });
  } catch (error) {
    console.error('Get budget error:', error);
    res.status(500).json({ error: 'Failed to fetch budget' });
  }
};

export const updateBudgetItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { category, description, estimatedCost, actualCost } = req.body;

    const budgetItem = await prisma.budgetItem.update({
      where: { id },
      data: {
        ...(category && { category }),
        ...(description && { description }),
        ...(estimatedCost && { estimatedCost: parseFloat(estimatedCost) }),
        ...(actualCost !== undefined && { actualCost: actualCost ? parseFloat(actualCost) : null }),
      },
    });

    res.json(budgetItem);
  } catch (error) {
    console.error('Update budget item error:', error);
    res.status(500).json({ error: 'Failed to update budget item' });
  }
};

export const deleteBudgetItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    await prisma.budgetItem.delete({ where: { id } });

    res.json({ message: 'Budget item deleted successfully' });
  } catch (error) {
    console.error('Delete budget item error:', error);
    res.status(500).json({ error: 'Failed to delete budget item' });
  }
};
