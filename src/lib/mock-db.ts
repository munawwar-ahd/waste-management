import { User, PickupRequest, Product, Order, Collector } from './types';

export const INITIAL_USERS: User[] = [
  { id: 'u1', name: 'Munawwar', email: 'munawwar@example.com', role: 'user', credits: 150 },
  { id: 'admin1', name: 'System Admin', email: 'admin@ecoloop.com', role: 'admin', credits: 0 },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Recycled Plastic Tote',
    description: 'A durable tote bag made from 100% ocean-bound plastic.',
    price: 1200.00,
    creditPrice: 150,
    stock: 50,
    imageUrl: 'https://picsum.photos/seed/ecobag/400/400',
  },
  {
    id: 'p2',
    name: 'Bamboo Notebook',
    description: 'Sustainably sourced bamboo cover with recycled paper pages.',
    price: 950.00,
    creditPrice: 120,
    stock: 30,
    imageUrl: 'https://picsum.photos/seed/notebook/400/400',
  },
  {
    id: 'p3',
    name: 'Industrial Metal Lamp',
    description: 'Vintage-style lamp crafted from upcycled industrial scrap metal.',
    price: 3600.00,
    creditPrice: 450,
    stock: 10,
    imageUrl: 'https://picsum.photos/seed/lamp/400/400',
  },
];

export const INITIAL_PICKUPS: PickupRequest[] = [
  {
    id: 'req1',
    userId: 'u1',
    wasteType: 'plastic',
    estimatedWeightKg: 5,
    pickupDate: '2024-06-15',
    pickupTime: '10:00',
    address: '123 Green Lane, Eco City',
    status: 'completed',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'req2',
    userId: 'u1',
    wasteType: 'paper',
    estimatedWeightKg: 2,
    pickupDate: '2024-06-20',
    pickupTime: '14:00',
    address: '123 Green Lane, Eco City',
    status: 'pending',
    createdAt: new Date().toISOString(),
  },
];

export const INITIAL_COLLECTORS: Collector[] = [
  { id: 'c1', name: 'Dave Miller', currentLocation: 'Central Hub', availabilityStatus: 'available', currentPickupVolumeKg: 0 },
  { id: 'c2', name: 'Sarah Wilson', currentLocation: 'North Sector', availabilityStatus: 'on_pickup', currentPickupVolumeKg: 45 },
];

// In-memory simulation of persistent storage
let users = [...INITIAL_USERS];
let products = [...INITIAL_PRODUCTS];
let pickups = [...INITIAL_PICKUPS];
let collectors = [...INITIAL_COLLECTORS];
let orders: Order[] = [];

export const db = {
  getUsers: () => users,
  getUser: (id: string) => users.find(u => u.id === id),
  getProducts: () => products,
  getPickups: () => pickups,
  getOrders: () => orders,
  getCollectors: () => collectors,
  addPickup: (pickup: PickupRequest) => pickups.push(pickup),
  updatePickupStatus: (id: string, status: PickupRequest['status'], collectorId?: string) => {
    const p = pickups.find(req => req.id === id);
    if (p) {
      p.status = status;
      if (collectorId) p.collectorId = collectorId;
      
      if (status === 'completed') {
        const user = users.find(u => u.id === p.userId);
        if (user) {
          const rates = { plastic: 10, paper: 5, metal: 15, mixed: 8 };
          user.credits += p.estimatedWeightKg * rates[p.wasteType];
        }
      }
    }
  },
  createOrder: (order: Order) => orders.push(order),
};
