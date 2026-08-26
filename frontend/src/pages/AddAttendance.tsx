import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Fixed interface types: changed 'str' to 'string'
interface Student {
  rollNo: string;
  name: string;
}

export const AddAttendance: React.FC = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState<{ [rollNo: string]: 'Present' | 'Absent' }>({});
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch student list from FastAPI backend
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/students');
        if (response.ok) {
          const data: Student[] = await response.json();
          setStudents(data);
          
          // Default all fetched students to 'Present'
          const initialAttendance: { [rollNo: string]: 'Present' | 'Absent' } = {};
          data.forEach((student) => {
            initialAttendance[student.rollNo] = 'Present';
          });
          setAttendance(initialAttendance);
        } else {
          alert('Failed to fetch students from database.');
        }
      } catch (error) {
        console.error('Error fetching students:', error);
        alert('Could not connect to server.');
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  // Toggle status between Present and Absent
  const toggleAttendance = (rollNo: string) => {
    setAttendance((prev) => ({
      ...prev,
      [rollNo]: prev[rollNo] === 'Present' ? 'Absent' : 'Present',
    }));
  };

  // Submit attendance to backend
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('http://127.0.0.1:8000/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date, attendance }),
      });

      if (response.ok) {
        alert(`Attendance marked successfully for ${date}!`);
        navigate('/dashboard');
      } else {
        alert('Failed to save attendance.');
      }
    } catch (error) {
      console.error('Error saving attendance:', error);
      alert('Error connecting to backend.');
    }
  };

  if (loading) {
    return <div style={{ color: '#fff', textAlign: 'center', marginTop: '3rem' }}>Loading students...</div>;
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', color: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>Mark Student Attendance</h2>
        <button
          onClick={() => navigate('/dashboard')}
          style={{ padding: '8px 16px', background: '#64748b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Back to Dashboard
        </button>
      </div>

      <div style={{ background: '#1e293b', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <label style={{ marginRight: '10px', fontWeight: 'bold' }}>Select Date: </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #475569', background: '#0f172a', color: '#fff' }}
          />
        </div>
        <div style={{ fontWeight: 'bold', color: '#38bdf8' }}>
          Total Students = {students.length}
        </div>
      </div>

      {students.length === 0 ? (
        <div style={{ background: '#1e293b', border: '1px solid #ef4444', color: '#ef4444', padding: '2rem', textAlign: 'center', borderRadius: '8px', fontWeight: 'bold' }}>
          Students are not added by teacher yet! Please add students first.
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: '#1e293b', borderRadius: '8px', overflow: 'hidden' }}>
            <thead>
              <tr style={{ background: '#334155', textAlign: 'left' }}>
                <th style={{ padding: '12px 16px' }}>Roll Number</th>
                <th style={{ padding: '12px 16px' }}>Student Name</th>
                <th style={{ padding: '12px 16px', textAlign: 'center' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => {
                const status = attendance[student.rollNo] || 'Present';
                const isPresent = status === 'Present';
                return (
                  <tr key={student.rollNo} style={{ borderBottom: '1px solid #334155' }}>
                    <td style={{ padding: '12px 16px' }}>{student.rollNo}</td>
                    <td style={{ padding: '12px 16px' }}>{student.name}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                      <button
                        type="button"
                        onClick={() => toggleAttendance(student.rollNo)}
                        style={{
                          padding: '6px 20px',
                          borderRadius: '20px',
                          border: 'none',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          background: isPresent ? '#22c55e' : '#ef4444',
                          color: '#fff',
                        }}
                      >
                        {status}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
            <button
              type="submit"
              style={{ padding: '12px 24px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Submit Attendance
            </button>
          </div>
        </form>
      )}
    </div>
  );
};