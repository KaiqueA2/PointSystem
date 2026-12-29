import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => { api('/auth/session').then((result) => setUser(result.user)).catch(() => {}).finally(() => setLoading(false)); }, []);
  const signIn = async (username, password) => { try { setError(''); const result = await api('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) }); setUser(result.user); return { data: result }; } catch (reason) { setError(reason.message); return { error: reason }; } };
  const changePassword = async (currentPassword, newPassword) => { try { const result = await api('/auth/password', { method: 'POST', body: JSON.stringify({ currentPassword, newPassword }) }); setUser(result.user); return { data: result }; } catch (reason) { return { error: reason }; } };
  const signOut = async () => {
    setError('');
    try {
      await api('/auth/logout', { method: 'POST' });
      setUser(null);
      return { data: true };
    } catch (reason) {
      setUser(null);
      setError(
        'Não foi possível confirmar o logout no servidor. A interface foi desconectada; tente novamente antes de compartilhar este dispositivo.',
      );
      return { error: reason };
    }
  };
  const value = useMemo(() => ({ session: user ? { user } : null, user, profile: user, role: user?.role || null, loading, error, configured: true, signIn, signOut, changePassword }), [user, loading, error]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
