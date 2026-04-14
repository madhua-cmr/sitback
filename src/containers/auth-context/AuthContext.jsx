import { createContext, useContext, useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import { getFromStorage, saveToStorage, removeFromStorage } from '../../utils/helpers';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => getFromStorage('sitback-user', null));

  const login = useCallback((user) => {
    saveToStorage('sitback-user', user);
    setCurrentUser(user);
  }, []);

  const logout = useCallback(() => {
    removeFromStorage('sitback-user');
    setCurrentUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export default AuthContext;
