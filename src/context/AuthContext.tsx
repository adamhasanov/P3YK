import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export type OperatorRole = 'farmer' | 'vet' | 'ministry';

interface AuthState {
  isAuthenticated: boolean;
  role: OperatorRole | null;
  operatorName: string | null;
  login: (role: OperatorRole, name: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<OperatorRole | null>(null);
  const [operatorName, setOperatorName] = useState<string | null>(null);

  const login = (nextRole: OperatorRole, name: string) => {
    setRole(nextRole);
    setOperatorName(name);
  };

  const logout = () => {
    setRole(null);
    setOperatorName(null);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated: role !== null, role, operatorName, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
