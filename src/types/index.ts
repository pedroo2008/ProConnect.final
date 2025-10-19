export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  location?: string;
  isProfessional?: boolean;
}

export interface Professional {
  id: string;
  name: string;
  category: 'basica' | 'veiculos';
  experience: number;
  location: string;
  pricePerHour: number;
  rating: number;
  avatar?: string;
}

export interface Appointment {
  id: string;
  professionalId: string;
  professionalName: string;
  service: string;
  date: string;
  time: string;
  description: string;
  status: 'pending' | 'canceled' | 'completed';
  createdAt: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}
