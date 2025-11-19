import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { User } from '../types';

const Workers: React.FC = () => {
  const [workers, setWorkers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWorkers();
  }, []);

  const loadWorkers = async () => {
    try {
      const response = await api.get<User[]>('/workers');
      setWorkers(response.data);
    } catch (error) {
      console.error('Failed to load workers:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading">Loading workers...</div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="header-actions">
          <h2>All Workers</h2>
        </div>

        {workers.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <h3>No workers yet</h3>
            <p style={{ color: 'var(--secondary-color)' }}>
              Workers will appear here when they register
            </p>
          </div>
        ) : (
          <div className="grid grid-3">
            {workers.map((worker) => (
              <div key={worker.id} className="card">
                <h3 className="card-title">{worker.name}</h3>
                <div style={{ fontSize: '0.9rem' }}>
                  <p><strong>Email:</strong> {worker.email}</p>
                  <p><strong>Role:</strong>{' '}
                    <span className={`badge badge-${
                      worker.role === 'ADMIN' ? 'danger' :
                      worker.role === 'MANAGER' ? 'warning' :
                      worker.role === 'SUPERVISOR' ? 'info' :
                      'secondary'
                    }`}>
                      {worker.role}
                    </span>
                  </p>
                  {worker.phone && <p><strong>Phone:</strong> {worker.phone}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Workers;
