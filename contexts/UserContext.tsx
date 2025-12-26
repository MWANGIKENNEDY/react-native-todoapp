import React, { createContext, ReactNode, useContext, useState } from 'react';

interface User {
  name: string;
  email: string;
  password: string;
}

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  bookmarked: boolean;
}

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Welcome to your To-Do app!', completed: false, bookmarked: true },
    { id: 2, text: 'Add your first task', completed: false, bookmarked: false },
  ]);

  return (
    <UserContext.Provider value={{ user, setUser, todos, setTodos }}>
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