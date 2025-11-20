// src/auth/AuthContext.jsx

import React, { useState, useEffect, useContext } from 'react';
import auth from '../../lib/auth-helper'; 
const AuthContext = React.createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(auth.isAuthenticated());
  const login = (jwt, cb) => {
  auth.authenticate(jwt, () => {
    const user = auth.isAuthenticated();
    setCurrentUser(user);
    console.log('Context updated with user:', user); 
    if (cb) cb();
  });
};
  const logout = (cb) => {
    auth.clearJWT(() => {
      setCurrentUser(false);
      if (cb) cb();
    });
  };
  const isLoggedIn = currentUser !== false;
  
  const user = currentUser && currentUser.user ? currentUser.user : {};

  return (
    <AuthContext.Provider value={{ 
      isLoggedIn, 
      user, 
      login, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

