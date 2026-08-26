import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface Student {
  rollNo: string;
  name: string;
}

interface AttendanceDoc {
  date: string;
  records: { [rollNo: string]: 'Present' | 'Absent' };
}

export const Reports: React.FC = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [attendanceDocs, setAttendanceDocs] = useState<AttendanceDoc[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentsRes, attendanceRes] = await Promise.all([
          fetch('http://127.0.0.1:8000/api/students'),
          fetch('http://127.0.0.1:8000/api/attendance-reports')
        ]);

        if (studentsRes.ok && attendanceRes.ok) {
          const studentsData = await studentsRes.json();
          const attendanceData = await attendanceRes.json();
          setStudents(studentsData);
          setAttendanceDocs(attendanceData);
        }
      } catch (err) {
        console.error('Error fetching reports:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter students based on search query
  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(search.toLowerCase())
  );

  // Download CSV logic
  const handleDownloadCSV = () => {
    if (attendanceDocs.length === 0) return;

    let csvContent = "data:text/csv;charset=utf-8,Roll No,Student Name";
    attendanceDocs.forEach(doc => {
      csvContent += `,${doc.date}`;
    });
    csvContent += "\n";

    students.forEach(student => {
      let row = `${student.rollNo},${student.name}`;
      attendanceDocs.forEach(doc => {
        const status = doc.records?.[student.rollNo] || 'N/A';
        row += `,${status}`;
      });
      csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "attendance_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return <div style={{ color: '#fff', textAlign: 'center', marginTop: '3rem' }}>Loading report...</div>;
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto', color: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>Attendance Reports</h2>
        <div>
          <button
            onClick={handleDownloadCSV}
            disabled={attendanceDocs.length === 0}
            style={{
              padding: '8px 16px',
              background: attendanceDocs.length === 0 ? '#475569' : '#10b981',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: attendanceDocs.length === 0 ? 'not-allowed' : 'pointer',
              marginRight: '10px',
              fontWeight: 'bold'
            }}
          >
            Download CSV Report
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            style={{ padding: '8px 16px', background: '#64748b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Back to Dashboard
          </button>
        </div>
      </div>

      <input
        type="text"
        placeholder="Filter by Student Name or Roll Number..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          marginBottom: '1.5rem',
          borderRadius: '4px',
          border: '1px solid #475569',
          background: '#0f172a',
          color: '#fff',
          boxSizing: 'border-box'
        }}
      />

      {attendanceDocs.length === 0 ? (
        <div style={{ background: '#1e293b', border: '1px solid #ef4444', color: '#ef4444', padding: '2rem', textAlign: 'center', borderRadius: '8px', fontWeight: 'bold' }}>
          No attendance records submitted yet! Mark attendance first to generate reports.
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: '#1e293b', borderRadius: '8px' }}>
            <thead>
              <tr style={{ background: '#334155', textAlign: 'left' }}>
                <th style={{ padding: '12px 16px' }}>Roll Number</th>
                <th style={{ padding: '12px 16px' }}>Student Name</th>
                {attendanceDocs.map((doc) => (
                  <th key={doc.date} style={{ padding: '12px 16px', textAlign: 'center' }}>{doc.date}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.rollNo} style={{ borderBottom: '1px solid #334155' }}>
                  <td style={{ padding: '12px 16px' }}>{student.rollNo}</td>
                  <td style={{ padding: '12px 16px' }}>{student.name}</td>
                  {attendanceDocs.map((doc) => {
                    const status = doc.records?.[student.rollNo] || 'N/A';
                    return (
                      <td key={doc.date} style={{ padding: '12px 16px', textAlign: 'center' }}>
                        <span style={{
                          color: status === 'Present' ? '#4ade80' : status === 'Absent' ? '#f87171' : '#94a3b8',
                          fontWeight: 'bold'
                        }}>
                          {status}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};