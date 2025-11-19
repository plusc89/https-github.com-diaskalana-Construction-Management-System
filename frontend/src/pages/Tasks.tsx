import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { Task, Project } from '../types';
import { format } from 'date-fns';

const Tasks: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [projectsRes] = await Promise.all([
        api.get<Project[]>('/projects')
      ]);

      setProjects(projectsRes.data);

      // Load tasks from all projects
      const allTasks: Task[] = [];
      for (const project of projectsRes.data) {
        try {
          const tasksRes = await api.get<Task[]>(`/tasks/project/${project.id}`);
          allTasks.push(...tasksRes.data);
        } catch (error) {
          console.error(`Failed to load tasks for project ${project.id}:`, error);
        }
      }
      setTasks(allTasks);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (taskId: string, newStatus: string) => {
    try {
      await api.put(`/tasks/${taskId}`, { status: newStatus });
      setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus as any } : t));
    } catch (error) {
      console.error('Failed to update task:', error);
      alert('Failed to update task status');
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading">Loading tasks...</div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="header-actions">
          <h2>All Tasks</h2>
        </div>

        {tasks.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <h3>No tasks yet</h3>
            <p style={{ color: 'var(--secondary-color)' }}>
              Tasks will appear here when you add them to your projects
            </p>
          </div>
        ) : (
          <div className="card">
            <table className="table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Project</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Assignee</th>
                  <th>Due Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td>
                      <strong>{task.title}</strong>
                      {task.description && (
                        <p style={{ fontSize: '0.85rem', color: 'var(--secondary-color)', margin: '0.25rem 0 0 0' }}>
                          {task.description.substring(0, 50)}{task.description.length > 50 ? '...' : ''}
                        </p>
                      )}
                    </td>
                    <td>{projects.find(p => p.id === task.projectId)?.name || 'Unknown'}</td>
                    <td>
                      <select
                        className="form-control"
                        value={task.status}
                        onChange={(e) => handleUpdateStatus(task.id, e.target.value)}
                        style={{ padding: '0.3rem', fontSize: '0.85rem' }}
                      >
                        <option value="TODO">To Do</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="REVIEW">Review</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="BLOCKED">Blocked</option>
                      </select>
                    </td>
                    <td>
                      <span className={`badge badge-${
                        task.priority === 'URGENT' ? 'danger' :
                        task.priority === 'HIGH' ? 'warning' :
                        task.priority === 'MEDIUM' ? 'info' :
                        'secondary'
                      }`}>
                        {task.priority}
                      </span>
                    </td>
                    <td>{task.assignee?.name || 'Unassigned'}</td>
                    <td>{task.dueDate ? format(new Date(task.dueDate), 'MMM dd, yyyy') : 'N/A'}</td>
                    <td>
                      <button
                        className="btn btn-primary"
                        style={{ padding: '0.3rem 0.6rem', fontSize: '0.85rem' }}
                        onClick={() => window.location.href = `/projects/${task.projectId}`}
                      >
                        View Project
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default Tasks;
