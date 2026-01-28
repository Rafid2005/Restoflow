import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  MenuItem, InventoryItem, Order, Expense, Employee, BusinessProfile, 
  CashLedgerEntry, PaymentMethod, OrderStatus 
} from '../types';
import { generateId } from '../utils/helpers';

interface StoreContextType {
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  businessProfile: BusinessProfile;
  updateBusinessProfile: (profile: BusinessProfile) => void;
  orders: Order[];
  menu: MenuItem[];
  inventory: InventoryItem[];
  expenses: Expense[];
  employees: Employee[];
  ledger: CashLedgerEntry[];
  addOrder: (order: Order) => void;
  addExpense: (expense: Expense) => void;
  addInventoryItem: (item: InventoryItem) => void;
  updateInventoryStock: (id: string, qty: number, isAddition: boolean) => void;
  language: 'en' | 'bn';
  toggleLanguage: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

// SEED DATA
const SEED_PROFILE: BusinessProfile = {
  name: "Rubie Corp Bistro",
  address: "Gulshan 1, Dhaka, Bangladesh",
  phone: "+880 1700 000000",
  vatPercentage: 5,
  openingBalance: 50000
};

const SEED_MENU: MenuItem[] = [
  { id: 'm1', name: 'Beef Burger', category: 'Fast Food', price: 350, available: true, recipe: [{ inventoryId: 'inv1', quantity: 0.2 }, { inventoryId: 'inv2', quantity: 1 }] },
  { id: 'm2', name: 'Chicken Pizza (12")', category: 'Pizza', price: 850, available: true, recipe: [{ inventoryId: 'inv3', quantity: 0.3 }] },
  { id: 'm3', name: 'Cold Coffee', category: 'Beverage', price: 180, available: true, recipe: [{ inventoryId: 'inv4', quantity: 0.1 }] },
  { id: 'm4', name: 'Spicy Pasta', category: 'Italian', price: 450, available: true },
];

const SEED_INVENTORY: InventoryItem[] = [
  { id: 'inv1', name: 'Beef Mince', unit: 'kg', stock: 15.5, minStock: 5, avgCost: 750 },
  { id: 'inv2', name: 'Burger Bun', unit: 'pcs', stock: 45, minStock: 20, avgCost: 15 },
  { id: 'inv3', name: 'Mozzarella Cheese', unit: 'kg', stock: 8, minStock: 2, avgCost: 1200 },
  { id: 'inv4', name: 'Milk', unit: 'liter', stock: 20, minStock: 5, avgCost: 90 },
];

const SEED_EMPLOYEES: Employee[] = [
  { id: 'emp1', name: 'Rahim Uddin', phone: '01711112222', position: 'Chef', salary: 25000, joinDate: '2023-01-01' },
  { id: 'emp2', name: 'Karim Mia', phone: '01822223333', position: 'Waiter', salary: 12000, joinDate: '2023-03-15' },
];

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile>(SEED_PROFILE);
  const [menu] = useState<MenuItem[]>(SEED_MENU);
  const [inventory, setInventory] = useState<InventoryItem[]>(SEED_INVENTORY);
  const [employees] = useState<Employee[]>(SEED_EMPLOYEES);
  const [orders, setOrders] = useState<Order[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [ledger, setLedger] = useState<CashLedgerEntry[]>([]);
  const [language, setLanguage] = useState<'en' | 'bn'>('en');

  // Initialize some seed orders/expenses on mount
  useEffect(() => {
    const seedOrders: Order[] = [
      {
        id: 'ord-1001', date: new Date().toISOString(), waiter: 'Karim Mia', tableNumber: '5',
        items: [{ menuItemId: 'm1', name: 'Beef Burger', quantity: 2, price: 350 }],
        subtotal: 700, vat: 35, discount: 0, grandTotal: 735, paidAmount: 735, dueAmount: 0,
        paymentMethod: PaymentMethod.CASH, status: OrderStatus.COMPLETED
      },
      {
        id: 'ord-1002', date: new Date().toISOString(), waiter: 'Karim Mia', tableNumber: '2',
        items: [{ menuItemId: 'm3', name: 'Cold Coffee', quantity: 1, price: 180 }],
        subtotal: 180, vat: 9, discount: 0, grandTotal: 189, paidAmount: 189, dueAmount: 0,
        paymentMethod: PaymentMethod.BKASH, status: OrderStatus.COMPLETED
      }
    ];
    setOrders(seedOrders);
    
    // Initial Ledger
    setLedger([
      { id: 'l1', date: new Date().toISOString(), description: 'Opening Balance', amount: businessProfile.openingBalance, type: 'CASH' },
      { id: 'l2', date: new Date().toISOString(), description: 'Order #ord-1001', amount: 735, type: 'CASH' },
      { id: 'l3', date: new Date().toISOString(), description: 'Order #ord-1002', amount: 189, type: 'MFS' },
    ]);
  }, [businessProfile.openingBalance]);

  const login = (password: string) => {
    if (password === 'admin123') { // Simple hardcoded check for demo
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const updateBusinessProfile = (profile: BusinessProfile) => {
    setBusinessProfile(profile);
  };

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    
    // Update Ledger
    if (order.paidAmount > 0) {
      const type = [PaymentMethod.BKASH, PaymentMethod.NAGAD, PaymentMethod.ROCKET].includes(order.paymentMethod) 
        ? 'MFS' 
        : order.paymentMethod === PaymentMethod.BANK ? 'BANK' : 'CASH';
      
      const entry: CashLedgerEntry = {
        id: generateId(),
        date: new Date().toISOString(),
        description: `Order #${order.id}`,
        amount: order.paidAmount,
        type: type,
        referenceId: order.id
      };
      setLedger(prev => [...prev, entry]);
    }

    // Deduct Inventory
    order.items.forEach(orderItem => {
      const menuItem = menu.find(m => m.id === orderItem.menuItemId);
      if (menuItem && menuItem.recipe) {
        menuItem.recipe.forEach(recipeItem => {
          updateInventoryStock(recipeItem.inventoryId, recipeItem.quantity * orderItem.quantity, false);
        });
      }
    });
  };

  const addExpense = (expense: Expense) => {
    setExpenses(prev => [expense, ...prev]);
    const type = [PaymentMethod.BKASH, PaymentMethod.NAGAD, PaymentMethod.ROCKET].includes(expense.paymentMethod) 
        ? 'MFS' 
        : expense.paymentMethod === PaymentMethod.BANK ? 'BANK' : 'CASH';

    const entry: CashLedgerEntry = {
      id: generateId(),
      date: new Date().toISOString(),
      description: `Expense: ${expense.category}`,
      amount: -expense.amount,
      type: type,
      referenceId: expense.id
    };
    setLedger(prev => [...prev, entry]);
  };

  const addInventoryItem = (item: InventoryItem) => {
    setInventory(prev => [...prev, item]);
  };

  const updateInventoryStock = (id: string, qty: number, isAddition: boolean) => {
    setInventory(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          stock: isAddition ? item.stock + qty : item.stock - qty
        };
      }
      return item;
    }));
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'bn' : 'en');
  };

  return (
    <StoreContext.Provider value={{
      isAuthenticated, login, logout,
      businessProfile, updateBusinessProfile, orders, menu, inventory, expenses, employees, ledger,
      addOrder, addExpense, addInventoryItem, updateInventoryStock, language, toggleLanguage
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};