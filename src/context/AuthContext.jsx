import React, { createContext, useState, useContext, useEffect, useRef } from 'react';

const AuthContext = createContext();

// Initialize user from localStorage at module load time
const initializeUser = () => {
  try {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('authToken');
    if (storedUser && storedToken) {
      return JSON.parse(storedUser);
    }
  } catch (error) {
    console.error('Error initializing user:', error);
  }
  return null;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(initializeUser);
  const [isReady, setIsReady] = useState(false);
  const initChecked = useRef(false);

  // Only run once to check for stored user
  useEffect(() => {
    if (initChecked.current) return;
    initChecked.current = true;

    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('authToken');

    console.log('AuthContext init check - stored user:', !!storedUser, 'stored token:', !!storedToken);

    if (storedUser && storedToken) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        console.log('User restored from localStorage:', parsedUser.name);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('authToken');
        setUser(null);
      }
    } else {
      setUser(null);
    }

    // Mark auth readiness after initial check completes
    setIsReady(true);
  }, []);

  const login = (userData) => {
    console.log('AuthContext: Logging in user', userData.name);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('authToken', 'demo_token_' + Date.now());
    setUser(userData);
  };

  const logout = () => {
    console.log('Logging out user');
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
  };

  const updateUser = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, isReady, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
