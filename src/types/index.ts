export interface User {
  _id?: string;
  email: string;
  name: string;
  avatar?: string;
  password?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Note {
  _id?: string;
  userId: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  color: string;
  isPinned: boolean;
  isArchived: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
}