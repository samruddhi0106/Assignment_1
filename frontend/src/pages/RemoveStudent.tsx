import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const RemoveStudent: React.FC = () => {
  const [rollNo, setRollNo] = useState('');
  const navigate = useNavigate();

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch(`http://127.0.0.1:8000/api/students/${rollNo}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message || `Student with Roll No ${rollNo} deleted!`);
        setRollNo('');
      } else {
        alert(data.detail || 'Student not found');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Error connecting to backend server.');
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Remove Student</h2>
      <form onSubmit={handleDelete} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
        <input
          type="text"
          placeholder="Enter Roll Number to Delete"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
          required
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #475569', background: '#0f172a', color: '#fff' }}
        />
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button type="submit" style={{ padding: '10px 20px', background: '#dc2626', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            Delete Student
          </button>
          <button type="button" onClick={() => navigate('/dashboard')} style={{ padding: '10px 20px', background: '#64748b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};