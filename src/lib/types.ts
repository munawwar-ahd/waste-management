export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  credits: number;
}

export type WasteType = 'plastic' | 'paper' | 'metal' | 'mixed';

export type PickupStatus = 'pending' | 'assigned' | 'completed';

export interface PickupRequest {
  id: string;
  userId: string;
  wasteType: WasteType;
  estimatedWeightKg: number;
  pickupDate: string;
  pickupTime: string;
  address: string;
  status: PickupStatus;
  collectorId?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  creditPrice: number;
  stock: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  userId: string;
  items: { productId: string; quantity: number }[];
  totalAmount: number;
  totalCredits: number;
  paymentMethod: 'cash' | 'credits' | 'mixed';
  status: 'processing' | 'shipped' | 'delivered';
  createdAt: string;
}

export interface Collector {
  id: string;
  name: string;
  currentLocation: string;
  availabilityStatus: 'available' | 'on_pickup' | 'unavailable';
  currentPickupVolumeKg: number;
}