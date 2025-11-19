import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { Project, Task, BudgetItem, Material, ProjectWorker } from '../types';
import { format } from 'date-fns';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProject();
  }, [id]);

  const loadProject = async () => {
    try {
      const response = await api.get(`/projects/${id}`);
      setProject(response.data);
    } catch (error) {
      console.error('Failed to load project:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading">Loading project...</div>
      </>
    );
  }

  if (!project) {
    return (
      <>
        <Navbar />
        <div className="container">
          <div className="card">
            <h2>Project not found</h2>
            <Link to="/projects" className="btn btn-primary">Back to Projects</Link>
          </div>
        </div>
      </>
    );
  }

  const tasks = (project as any).tasks || [];
  const budgetItems = (project as any).budgetItems || [];
  const materials = (project as any).materials || [];
  const workers = (project as any).workers || [];

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="header-actions">
          <h2>{project.name}</h2>
          <Link to="/projects" className="btn btn-secondary">Back</Link>
        </div>

        <div className="card">
          <h3 className="card-title">Project Information</h3>
          <div className="grid grid-2">
            <div>
              <p><strong>Location:</strong> {project.location}</p>
              <p><strong>Status:</strong>{' '}
                <span className={`badge badge-${
                  project.status === 'COMPLETED' ? 'success' :
                  project.status === 'IN_PROGRESS' ? 'info' :
                  'warning'
                }`}>
                  {project.status.replace('_', ' ')}
                </span>
              </p>
              <p><strong>Budget:</strong> ${project.budget.toLocaleString()}</p>
            </div>
            <div>
              <p><strong>Start Date:</strong> {format(new Date(project.startDate), 'MMM dd, yyyy')}</p>
              {project.endDate && (
                <p><strong>End Date:</strong> {format(new Date(project.endDate), 'MMM dd, yyyy')}</p>
              )}
              <p><strong>Manager:</strong> {project.manager?.name}</p>
            </div>
          </div>
          {project.description && (
            <div style={{ marginTop: '1rem' }}>
              <p><strong>Description:</strong></p>
              <p>{project.description}</p>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Tasks ({tasks.length})</h3>
          </div>
          {tasks.length === 0 ? (
            <p style={{ color: 'var(--secondary-color)' }}>No tasks yet</p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Assignee</th>
                  <th>Due Date</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task: Task) => (
                  <tr key={task.id}>
                    <td>{task.title}</td>
                    <td>
                      <span className={`badge badge-${
                        task.status === 'COMPLETED' ? 'success' :
                        task.status === 'IN_PROGRESS' ? 'info' :
                        'warning'
                      }`}>
                        {task.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td>
                      <span className={`badge badge-${
                        task.priority === 'URGENT' ? 'danger' :
                        task.priority === 'HIGH' ? 'warning' :
                        'secondary'
                      }`}>
                        {task.priority}
                      </span>
                    </td>
                    <td>{task.assignee?.name || 'Unassigned'}</td>
                    <td>{task.dueDate ? format(new Date(task.dueDate), 'MMM dd, yyyy') : 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="grid grid-2">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Budget ({budgetItems.length} items)</h3>
            </div>
            {budgetItems.length === 0 ? (
              <p style={{ color: 'var(--secondary-color)' }}>No budget items</p>
            ) : (
              budgetItems.map((item: BudgetItem) => (
                <div key={item.id} style={{ marginBottom: '0.5rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
                  <p><strong>{item.category}:</strong> {item.description}</p>
                  <p>Estimated: ${item.estimatedCost.toLocaleString()} | Actual: ${item.actualCost?.toLocaleString() || 'N/A'}</p>
                </div>
              ))
            )}
          </div>

          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Materials ({materials.length})</h3>
            </div>
            {materials.length === 0 ? (
              <p style={{ color: 'var(--secondary-color)' }}>No materials</p>
            ) : (
              materials.map((material: Material) => (
                <div key={material.id} style={{ marginBottom: '0.5rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
                  <p><strong>{material.name}</strong></p>
                  <p>{material.quantity} {material.unit} @ ${material.unitCost}/{material.unit}</p>
                  <span className={`badge badge-${
                    material.status === 'RECEIVED' ? 'success' :
                    material.status === 'IN_TRANSIT' ? 'info' :
                    'warning'
                  }`}>
                    {material.status.replace('_', ' ')}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Workers ({workers.length})</h3>
          </div>
          {workers.length === 0 ? (
            <p style={{ color: 'var(--secondary-color)' }}>No workers assigned</p>
          ) : (
            <div className="grid grid-3">
              {workers.map((pw: ProjectWorker) => (
                <div key={pw.id} className="card">
                  <p><strong>{pw.worker?.name}</strong></p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--secondary-color)' }}>{pw.role}</p>
                  <p style={{ fontSize: '0.85rem' }}>{pw.worker?.email}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ProjectDetail;
