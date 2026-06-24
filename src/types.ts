export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'served' | 'cancelled';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'starters' | 'sushi' | 'ramen' | 'rice bowls' | 'mains' | 'desserts' | 'beverages' | 'mocktails' | 'kids menu' | 'specials';
  image: string;
  isVeg: boolean;
  description: string;
  tags?: string[];
  isPopular?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  variant: 'Small' | 'Regular' | 'Large';
  spiceLevel: 'None' | 'Mild' | 'Medium' | 'Hot' | 'Extra Hot';
  addOns: { name: string; price: number }[];
  note?: string;
}

export interface OrderItem extends CartItem {
  id: string; // unique identifier for the specific line item
  round: number; // 1 or 2
  status: 'pending' | 'preparing' | 'ready' | 'served' | 'cancelled';
}

export interface Order {
  id: string; // e.g. ORD-0042
  tableNumber: number;
  items: OrderItem[];
  status: OrderStatus;
  createdAt: string;
  subtotal: number;
  gst: number;
  grandTotal: number;
  tableStatus: 'empty' | 'occupied' | 'bill_requested' | 'reserved' | 'cleaning';
  specialInstructions?: string;
}

export interface RestaurantTable {
  id: number;
  name: string;
  status: 'free' | 'occupied' | 'bill_requested' | 'reserved' | 'cleaning';
  currentOrderId?: string;
  capacity: number;
  timeOccupiedMinutes?: number;
}

export interface DailyMetrics {
  totalRevenue: number;
  ordersToday: number;
  averageOrderValue: number;
  activeTables: number;
  cancelledOrders: number;
  avgPrepTime: number;
}
