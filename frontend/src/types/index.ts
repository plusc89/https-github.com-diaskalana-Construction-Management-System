export interface User {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'MANAGER' | 'SUPERVISOR' | 'WORKER';
  phone?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  location: string;
  startDate: string;
  endDate?: string;
  status: 'PLANNING' | 'IN_PROGRESS' | 'ON_HOLD' | 'COMPLETED' | 'CANCELLED';
  budget: number;
  managerId: string;
  manager?: User;
  createdAt: string;
  updatedAt: string;
  _count?: {
    tasks: number;
    workers: number;
    materials: number;
  };
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  projectId: string;
  assigneeId?: string;
  status: 'TODO' | 'IN_PROGRESS' | 'REVIEW' | 'COMPLETED' | 'BLOCKED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  startDate?: string;
  dueDate?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
  assignee?: User;
}

export interface BudgetItem {
  id: string;
  projectId: string;
  category: 'LABOR' | 'MATERIALS' | 'EQUIPMENT' | 'PERMITS' | 'SUBCONTRACTORS' | 'OVERHEAD' | 'OTHER';
  description: string;
  estimatedCost: number;
  actualCost?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Material {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  quantity: number;
  unit: string;
  unitCost: number;
  supplier?: string;
  status: 'NEEDED' | 'ORDERED' | 'IN_TRANSIT' | 'RECEIVED' | 'IN_USE' | 'DEPLETED';
  orderedAt?: string;
  receivedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectWorker {
  id: string;
  projectId: string;
  workerId: string;
  role: string;
  assignedAt: string;
  worker?: User;
}

export interface AuthResponse {
  user: User;
  token: string;
}
