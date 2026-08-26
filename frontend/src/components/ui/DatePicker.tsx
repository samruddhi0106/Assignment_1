import React from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';

interface DatePickerProps {
  selectedDate: string;
  onChange: (date: string) => void;
}

export const DatePicker: React.FC<DatePickerProps> = ({ selectedDate, onChange }) => {
  return (
    <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2">
      <CalendarIcon className="w-4 h-4 text-indigo-400" />
      <input
        type="date"
        className="bg-transparent text-white text-sm focus:outline-none"
        value={selectedDate}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};