export interface Student {
  _id: string;
  name: string;
  rollNo: string;
  class: string;
}

export interface AttendanceRecord {
  studentId: string;
  status: 'Present' | 'Absent';
}

export interface AnalyticsData {
  overallAverage: number;
  totalStudents: number;
  totalPresent: number;
  totalAbsent: number;
}