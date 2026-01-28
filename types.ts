export enum PaymentMethod {
  CASH = 'Cash',
  CARD = 'Card',
  BKASH = 'bKash',
  NAGAD = 'Nagad',
  ROCKET = 'Rocket',
  BANK = 'Bank'
}

export enum OrderStatus {
  PENDING = 'Pending',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  available: boolean;
  recipe?: RecipeItem[];
}

export interface RecipeItem {
  inventoryId: string;
  quantity: number; // Amount used per order
}

export interface InventoryItem {
  id: string;
  name: string;
  unit: string;
  stock: number;
  minStock: number;
  avgCost: number;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  date: string;
  waiter?: string;
  tableNumber?: string;
  items: OrderItem[];
  subtotal: number;
  vat: number;
  discount: number;
  grandTotal: number;
  paidAmount: number;
  dueAmount: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
}

export interface Expense {
  id: string;
  date: string;
  category: string;
  amount: number;
  notes: string;
  paymentMethod: PaymentMethod;
  isRecurring: boolean;
}

export interface Employee {
  id: string;
  name: string;
  phone: string;
  position: string;
  salary: number;
  joinDate: string;
}

export interface BusinessProfile {
  name: string;
  address: string;
  phone: string;
  vatPercentage: number;
  openingBalance: number;
}

export interface CashLedgerEntry {
  id: string;
  date: string;
  description: string;
  amount: number; // Positive for income, negative for expense
  type: 'CASH' | 'MFS' | 'BANK';
  referenceId?: string;
}
