import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  profile_photo: string | null;
  theme: string;
}

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  updateProfilePhoto: (photoUrl: string) => void;
  isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load user from localStorage
    const storedUser = localStorage.getItem('tomotask_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to parse stored user:', error);
      }
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // Save user to localStorage whenever it changes
    if (user) {
      localStorage.setItem('tomotask_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('tomotask_user');
    }
  }, [user]);

  const updateProfilePhoto = (photoUrl: string) => {
    if (user) {
      const updatedUser = { ...user, profile_photo: photoUrl };
      setUser(updatedUser);
    }
  };

  return (
    <UserContext.Provider value={{ user, setUser, updateProfilePhoto, isLoading }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
