import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface User {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  password: string;
}

interface AuthContextType {
  currentUser: User | null;
  login: (identifier: string, password: string) => Promise<{ success: boolean; message: string }>;
  signup: (userData: Omit<User, 'id'>) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  resetPassword: (email: string) => Promise<{ success: boolean; message: string }>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }

    const users = localStorage.getItem('users');
    if (!users) {
      const defaultUsers: User[] = [
        {
          id: '1',
          fullName: 'Test User',
          phone: '08012345678',
          email: 'user@fng.com',
          password: 'user123'
        }
      ];
      localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
  }, []);

  const login = async (identifier: string, password: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
        
        const user = users.find(u => 
          (u.email && u.email.toLowerCase() === identifier.toLowerCase()) ||
          u.phone === identifier ||
          identifier === 'user123'
        );

        if (!user) {
          setIsLoading(false);
          resolve({ success: false, message: 'No account found with this email/phone number' });
          return;
        }

        if (user.password !== password) {
          setIsLoading(false);
          resolve({ success: false, message: 'Incorrect password' });
          return;
        }

        setCurrentUser(user);
        localStorage.setItem('currentUser', JSON.stringify(user));
        setIsLoading(false);
        resolve({ success: true, message: 'Login successful!' });
      }, 1000);
    });
  };

  const signup = async (userData: Omit<User, 'id'>): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
        
        const existingUser = users.find(u => 
          u.phone === userData.phone || 
          (userData.email && u.email && u.email.toLowerCase() === userData.email.toLowerCase())
        );

        if (existingUser) {
          setIsLoading(false);
          resolve({ 
            success: false, 
            message: existingUser.phone === userData.phone 
              ? 'Phone number already registered' 
              : 'Email already registered' 
          });
          return;
        }

        const newUser: User = {
          ...userData,
          id: Date.now().toString()
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        setIsLoading(false);
        resolve({ success: true, message: 'Account created successfully!' });
      }, 1200);
    });
  };

  const resetPassword = async (email: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email && u.email.toLowerCase() === email.toLowerCase());

        setIsLoading(false);
        if (user) {
          resolve({ success: true, message: 'Reset link sent to your email!' });
        } else {
          resolve({ success: false, message: 'There is no account with this your info nigga' });
        }
      }, 800);
    });
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const value = {
    currentUser,
    login,
    signup,
    logout,
    resetPassword,
    isLoading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}