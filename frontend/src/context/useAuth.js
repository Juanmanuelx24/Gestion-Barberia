import { useContext } from 'react';
import { AuthContext } from './AuthContextContext.js';

export const useAuth = () => useContext(AuthContext);
