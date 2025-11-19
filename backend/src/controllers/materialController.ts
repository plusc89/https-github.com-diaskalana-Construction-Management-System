import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import prisma from '../config/database';

export const createMaterial = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { projectId, name, description, quantity, unit, unitCost, supplier, status, orderedAt } = req.body;

    const material = await prisma.material.create({
      data: {
        projectId,
        name,
        description,
        quantity: parseFloat(quantity),
        unit,
        unitCost: parseFloat(unitCost),
        supplier,
        status: status || 'NEEDED',
        orderedAt: orderedAt ? new Date(orderedAt) : null,
      },
    });

    res.status(201).json(material);
  } catch (error) {
    console.error('Create material error:', error);
    res.status(500).json({ error: 'Failed to create material' });
  }
};

export const getMaterialsByProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { projectId } = req.params;

    const materials = await prisma.material.findMany({
      where: { projectId },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Calculate total cost
    const totalCost = materials.reduce((sum, material) => sum + (material.quantity * material.unitCost), 0);

    res.json({ materials, totalCost });
  } catch (error) {
    console.error('Get materials error:', error);
    res.status(500).json({ error: 'Failed to fetch materials' });
  }
};

export const updateMaterial = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, description, quantity, unit, unitCost, supplier, status, orderedAt, receivedAt } = req.body;

    const material = await prisma.material.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(quantity && { quantity: parseFloat(quantity) }),
        ...(unit && { unit }),
        ...(unitCost && { unitCost: parseFloat(unitCost) }),
        ...(supplier !== undefined && { supplier }),
        ...(status && { status }),
        ...(orderedAt !== undefined && { orderedAt: orderedAt ? new Date(orderedAt) : null }),
        ...(receivedAt !== undefined && { receivedAt: receivedAt ? new Date(receivedAt) : null }),
      },
    });

    res.json(material);
  } catch (error) {
    console.error('Update material error:', error);
    res.status(500).json({ error: 'Failed to update material' });
  }
};

export const deleteMaterial = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    await prisma.material.delete({ where: { id } });

    res.json({ message: 'Material deleted successfully' });
  } catch (error) {
    console.error('Delete material error:', error);
    res.status(500).json({ error: 'Failed to delete material' });
  }
};
