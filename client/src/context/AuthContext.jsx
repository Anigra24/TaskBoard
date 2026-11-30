
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('taskboard_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      localStorage.removeItem('taskboard_user');
      return null;
    }
  });

  const [loading, setLoading] = useState(true);

  const saveSession = useCallback((token, userData) => {
    localStorage.setItem('taskboard_token', token);
    localStorage.setItem('taskboard_user', JSON.stringify(userData));
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('taskboard_token');
    localStorage.removeItem('taskboard_user');
    setUser(null);
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
    };

    window.addEventListener('taskboard:unauthorized', handleUnauthorized);

    const verifySession = async () => {
      const token = localStorage.getItem('taskboard_token');

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get('/auth/me');
        const userData = response.data.user;

        localStorage.setItem('taskboard_user', JSON.stringify(userData));
        setUser(userData);
      } catch {
        logout();
      } finally {
        setLoading(false);
      }
    };

    verifySession();

    return () => {
      window.removeEventListener('taskboard:unauthorized', handleUnauthorized);
    };
  }, [logout]);

  const login = async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    saveSession(response.data.token, response.data.user);
    return response.data;
  };

  const register = async (userData) => {
    const response = await api.post('/auth/register', userData);
    saveSession(response.data.token, response.data.user);
    return response.data;
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user && localStorage.getItem('taskboard_token')),
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }

  return context;
}
