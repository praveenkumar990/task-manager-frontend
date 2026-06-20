import React, { createContext, useState, useEffect, useContext } from 'react';
import API from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const checkLoggedIn = async () => {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await API.get('/auth/me');
        if (res.data.success) {
          setUser(res.data.data);
          // Sync token just in case
          if (localStorage.getItem('token')) {
            localStorage.setItem('token', token);
          } else {
            sessionStorage.setItem('token', token);
          }
        }
      } catch (err) {
        console.error('Auto login failed:', err);
        // Clear tokens
        localStorage.removeItem('token');
        sessionStorage.removeItem('token');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkLoggedIn();
  }, []);

  // Register User
  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const res = await API.post('/auth/register', { name, email, password });
      if (res.data.success) {
        const { token } = res.data;
        // Register automatically logs in and saves session
        localStorage.setItem('token', token);
        setUser({
          _id: res.data._id,
          name: res.data.name,
          email: res.data.email
        });
        toast.success('Registration successful! Welcome.');
        return true;
      }
    } catch (err) {
      toast.error(err || 'Registration failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Login User
  const login = async (email, password, rememberMe) => {
    setLoading(true);
    try {
      const res = await API.post('/auth/login', { email, password });
      if (res.data.success) {
        const { token } = res.data;
        
        // Remember Login logic: use localStorage if true, sessionStorage if false
        if (rememberMe) {
          localStorage.setItem('token', token);
        } else {
          sessionStorage.setItem('token', token);
        }

        setUser({
          _id: res.data._id,
          name: res.data.name,
          email: res.data.email
        });
        toast.success(`Welcome back, ${res.data.name}!`);
        return true;
      }
    } catch (err) {
      toast.error(err || 'Login failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Logout User
  const logout = () => {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    setUser(null);
    toast.success('Logged out successfully.');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
