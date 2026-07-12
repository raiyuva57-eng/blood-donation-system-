import { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem('bd_token');
      const storedUser = localStorage.getItem('bd_user');

      if (token && storedUser) {
        try {
          setUser(JSON.parse(storedUser));
          const { data } = await authService.getProfile();
          setUser(data.data.user);
          localStorage.setItem('bd_user', JSON.stringify(data.data.user));
        } catch {
          localStorage.removeItem('bd_token');
          localStorage.removeItem('bd_user');
          setUser(null);
        }
      }
      setLoading(false);
    };
    init();
  }, []);

  const login = async (credentials) => {
    const { data } = await authService.login(credentials);
    localStorage.setItem('bd_token', data.data.token);
    localStorage.setItem('bd_user', JSON.stringify(data.data.user));
    setUser(data.data.user);
    return data.data.user;
  };

  const register = async (payload) => {
    const { data } = await authService.register(payload);
    localStorage.setItem('bd_token', data.data.token);
    localStorage.setItem('bd_user', JSON.stringify(data.data.user));
    setUser(data.data.user);
    return data.data.user;
  };

  const logout = () => {
    localStorage.removeItem('bd_token');
    localStorage.removeItem('bd_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);