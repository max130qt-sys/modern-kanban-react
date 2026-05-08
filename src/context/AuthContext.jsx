import {
  createContext,
  useContext,
  useState
} from 'react';

import { authService } from '../services/authService';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (userData) => {
    localStorage.setItem('token', 'kanban-token');
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const refreshUser = (emailToRefresh) => {
    const targetEmail = emailToRefresh || user?.email;
    if (targetEmail) {
      const allUsers = authService.getUsers();
      const updatedUser = allUsers.find(u => u.email === targetEmail);
      if (updatedUser) {
        const userData = {
          name: updatedUser.name,
          email: updatedUser.email,
          role: updatedUser.role,
          joined: updatedUser.joined
        };
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
