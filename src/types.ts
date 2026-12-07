export interface Service {
  id: string;
  name: string;
  category: 'hair' | 'face' | 'hair & makeup' | 'prewedding';
  price: string;
  duration: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  time: string;
  text: string;
  avatar: string;
  source: 'google' | 'submitted';
}

export interface Booking {
  id: string;
  clientName: string;
  clientPhone: string;
  serviceId: string;
  serviceName: string;
  date: string;
  timeSlot: string;
  notes?: string;
  createdAt: string;
  status: 'tertunda' | 'terkonfirmasi';
}
