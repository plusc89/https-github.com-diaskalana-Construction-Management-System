import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { Project } from '../types';

const Dashboard: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    inProgress: 0,
    completed: 0,
    planning: 0
  });

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await api.get<Project[]>('/projects');
      setProjects(response.data);

      // Calculate stats
      const total = response.data.length;
      const inProgress = response.data.filter(p => p.status === 'IN_PROGRESS').length;
      const completed = response.data.filter(p => p.status === 'COMPLETED').length;
      const planning = response.data.filter(p => p.status === 'PLANNING').length;

      setStats({ total, inProgress, completed, planning });
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading">Loading dashboard...</div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="header-actions">
          <h2>Dashboard</h2>
          <Link to="/projects/new" className="btn btn-primary">
            + New Project
          </Link>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>{stats.total}</h3>
            <p>Total Projects</p>
          </div>
          <div className="stat-card">
            <h3>{stats.planning}</h3>
            <p>Planning</p>
          </div>
          <div className="stat-card">
            <h3>{stats.inProgress}</h3>
            <p>In Progress</p>
          </div>
          <div className="stat-card">
            <h3>{stats.completed}</h3>
            <p>Completed</p>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Projects</h3>
          </div>
          {projects.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--secondary-color)' }}>
              No projects yet. Create your first project!
            </p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Manager</th>
                  <th>Budget</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.slice(0, 5).map((project) => (
                  <tr key={project.id}>
                    <td>{project.name}</td>
                    <td>{project.location}</td>
                    <td>
                      <span className={`badge badge-${
                        project.status === 'COMPLETED' ? 'success' :
                        project.status === 'IN_PROGRESS' ? 'info' :
                        project.status === 'PLANNING' ? 'warning' :
                        'secondary'
                      }`}>
                        {project.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td>{project.manager?.name || 'N/A'}</td>
                    <td>${project.budget.toLocaleString()}</td>
                    <td>
                      <Link to={`/projects/${project.id}`} className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
