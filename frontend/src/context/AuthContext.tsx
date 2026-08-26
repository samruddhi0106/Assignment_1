import React, { createContext, useContext, useState } from 'react';

interface AuthContextType {
  token: string | null;
  teacherName: string | null;
  login: (token: string, name: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [teacherName, setTeacherName] = useState<string | null>(localStorage.getItem('teacherName'));

  const login = (newToken: string, name: string) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('teacherName', name);
    setToken(newToken);
    setTeacherName(name);
  };

  const logout = () => {
    // Show pop-up alert on logout
    alert('Logged out successfully!');
    
    // Clear tokens & context state
    localStorage.removeItem('token');
    localStorage.removeItem('teacherName');
    setToken(null);
    setTeacherName(null);
  };

  return (
    <AuthContext.Provider value={{ token, teacherName, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};