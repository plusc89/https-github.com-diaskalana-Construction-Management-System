import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { Project } from '../types';
import { format } from 'date-fns';

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await api.get<Project[]>('/projects');
      setProjects(response.data);
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
      await api.delete(`/projects/${id}`);
      setProjects(projects.filter(p => p.id !== id));
    } catch (error) {
      console.error('Failed to delete project:', error);
      alert('Failed to delete project');
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading">Loading projects...</div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="header-actions">
          <h2>All Projects</h2>
          <Link to="/projects/new" className="btn btn-primary">
            + New Project
          </Link>
        </div>

        <div className="grid grid-2">
          {projects.map((project) => (
            <div key={project.id} className="card">
              <h3 className="card-title">{project.name}</h3>
              <p style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>
                {project.description || 'No description'}
              </p>
              <div style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
                <p><strong>Location:</strong> {project.location}</p>
                <p><strong>Status:</strong>{' '}
                  <span className={`badge badge-${
                    project.status === 'COMPLETED' ? 'success' :
                    project.status === 'IN_PROGRESS' ? 'info' :
                    project.status === 'PLANNING' ? 'warning' :
                    'secondary'
                  }`}>
                    {project.status.replace('_', ' ')}
                  </span>
                </p>
                <p><strong>Budget:</strong> ${project.budget.toLocaleString()}</p>
                <p><strong>Start Date:</strong> {format(new Date(project.startDate), 'MMM dd, yyyy')}</p>
                <p><strong>Manager:</strong> {project.manager?.name || 'N/A'}</p>
                {project._count && (
                  <p><strong>Tasks:</strong> {project._count.tasks} | <strong>Workers:</strong> {project._count.workers}</p>
                )}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link to={`/projects/${project.id}`} className="btn btn-primary">
                  View Details
                </Link>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(project.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {projects.length === 0 && (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <h3>No projects yet</h3>
            <p style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>
              Get started by creating your first project
            </p>
            <Link to="/projects/new" className="btn btn-primary">
              + Create Project
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default Projects;
