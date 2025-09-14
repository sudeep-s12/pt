import { useState, useEffect } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  loading: boolean;
}

// Default admin credentials
const DEFAULT_ADMIN = {
  username: 'admin',
  password: 'primetech123'
};

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const authToken = localStorage.getItem('primetech_auth_token');
    const authExpiry = localStorage.getItem('primetech_auth_expiry');
    
    if (authToken && authExpiry) {
      const now = new Date().getTime();
      const expiryTime = parseInt(authExpiry);
      
      if (now < expiryTime) {
        setIsAuthenticated(true);
      } else {
        // Token expired, clear storage
        localStorage.removeItem('primetech_auth_token');
        localStorage.removeItem('primetech_auth_expiry');
      }
    }
    
    setLoading(false);
  }, []);

  const login = (username: string, password: string): boolean => {
    if (username === DEFAULT_ADMIN.username && password === DEFAULT_ADMIN.password) {
      const token = btoa(`${username}:${Date.now()}`); // Simple token generation
      const expiry = new Date().getTime() + (24 * 60 * 60 * 1000); // 24 hours
      
      setIsAuthenticated(true);
      localStorage.setItem('primetech_auth_token', token);
      localStorage.setItem('primetech_auth_expiry', expiry.toString());
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('primetech_auth_token');
    localStorage.removeItem('primetech_auth_expiry');
  };

  return {
    isAuthenticated,
    loading,
    login,
    logout
  };
};