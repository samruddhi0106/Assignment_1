import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Dashboard: React.FC = () => {
  const { teacherName, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold' }}>Welcome, {teacherName || 'Teacher Admin'}!</h1>
          <p style={{ color: '#94a3b8', marginTop: '0.5rem' }}>Student Attendance System Dashboard</p>
        </div>
        <button 
          onClick={logout} 
          style={{ padding: '8px 16px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>

      {/* Action Buttons Area */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
        {/* Top Button: Add Attendance */}
        <div>
          <button 
            onClick={() => navigate('/add-attendance')} 
            style={{ padding: '12px 24px', background: '#8b5cf6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' }}
          >
            + Add Attendance
          </button>
        </div>

        {/* Lower Row: Add & Remove Student */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={() => navigate('/add-student')} 
            style={{ padding: '10px 20px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            + Add Student
          </button>
          <button 
            onClick={() => navigate('/remove-student')} 
            style={{ padding: '10px 20px', background: '#dc2626', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            - Remove Student
          </button>
        </div>
      </div>

      {/* Quick Overview Card */}
      <div style={{ background: '#1e293b', padding: '1.75rem', borderRadius: '8px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Quick Overview</h3>
        <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
          Select an option above to manage student records or view reports.
        </p>

        <button 
          onClick={() => navigate('/reports')} 
          style={{ padding: '10px 20px', background: '#10b981', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          View Reports
        </button>
      </div>
    </div>
  );
};