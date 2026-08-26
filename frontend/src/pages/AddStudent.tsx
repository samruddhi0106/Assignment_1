import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const AddStudent: React.FC = () => {
  const [name, setName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Send data to FastAPI Backend -> MongoDB Atlas
      const response = await fetch('http://127.0.0.1:8000/api/students', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name,
          rollNo: rollNo,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(`Student ${name} (Roll No: ${rollNo}) saved to database!`);
        navigate('/add-attendance');
      } else {
        alert(data.detail || 'Failed to add student to database.');
      }
    } catch (error) {
      console.error('Error adding student:', error);
      alert('Could not connect to backend server. Make sure FastAPI is running!');
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
        <input 
          type="text" 
          placeholder="Student Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #475569', background: '#0f172a', color: '#fff' }} 
          required 
        />
        <input 
          type="text" 
          placeholder="Roll Number" 
          value={rollNo} 
          onChange={(e) => setRollNo(e.target.value)} 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #475569', background: '#0f172a', color: '#fff' }} 
          required 
        />
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button type="submit" style={{ padding: '10px 20px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            Save Student
          </button>
          <button type="button" onClick={() => navigate('/dashboard')} style={{ padding: '10px 20px', background: '#64748b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};