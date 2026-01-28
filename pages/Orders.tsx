import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { OrderItem, PaymentMethod, OrderStatus, MenuItem } from '../types';
import { formatCurrency, generateId, formatDate } from '../utils/helpers';
import { Plus, Trash2, Printer } from 'lucide-react';

const Orders: React.FC = () => {
  const { orders, menu, businessProfile, addOrder } = useStore();
  const [showNewOrder, setShowNewOrder] = useState(false);
  
  // New Order State
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<string>('');
  const [waiter, setWaiter] = useState('');
  const [table, setTable] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.CASH);

  const handleAddItem = () => {
    if (!selectedItem) return;
    const menuItem = menu.find(m => m.id === selectedItem);
    if (!menuItem) return;

    const existing = cart.find(i => i.menuItemId === selectedItem);
    if (existing) {
      setCart(cart.map(i => i.menuItemId === selectedItem ? { ...i, quantity: i.quantity + 1 } : i));
    } else {
      setCart([...cart, { menuItemId: menuItem.id, name: menuItem.name, quantity: 1, price: menuItem.price }]);
    }
  };

  const handleRemoveItem = (id: string) => {
    setCart(cart.filter(i => i.menuItemId !== id));
  };

  const calculateTotal = () => {
    const subtotal = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    const vat = subtotal * (businessProfile.vatPercentage / 100);
    return { subtotal, vat, grandTotal: subtotal + vat };
  };

  const handleSubmitOrder = () => {
    if (cart.length === 0) return;
    const { subtotal, vat, grandTotal } = calculateTotal();
    
    addOrder({
      id: `ord-${generateId()}`,
      date: new Date().toISOString(),
      waiter,
      tableNumber: table,
      items: cart,
      subtotal,
      vat,
      discount: 0,
      grandTotal,
      paidAmount: grandTotal, // Assume full payment for simplicity
      dueAmount: 0,
      paymentMethod,
      status: OrderStatus.COMPLETED
    });
    
    setCart([]);
    setWaiter('');
    setTable('');
    setShowNewOrder(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Order Management</h2>
        <button 
          onClick={() => setShowNewOrder(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
        >
          <Plus size={18} />
          <span>New Order</span>
        </button>
      </div>

      {showNewOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 flex justify-between">
              <h3 className="text-xl font-bold">Create New Order</h3>
              <button onClick={() => setShowNewOrder(false)} className="text-slate-500 hover:text-slate-800">&times;</button>
            </div>
            
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column: Input */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                   <input type="text" placeholder="Table No." className="border p-2 rounded w-full" value={table} onChange={e => setTable(e.target.value)} />
                   <input type="text" placeholder="Waiter Name" className="border p-2 rounded w-full" value={waiter} onChange={e => setWaiter(e.target.value)} />
                </div>
                
                <div className="flex space-x-2">
                  <select 
                    className="border p-2 rounded w-full"
                    value={selectedItem}
                    onChange={e => setSelectedItem(e.target.value)}
                  >
                    <option value="">Select Menu Item</option>
                    {menu.filter(m => m.available).map(m => (
                      <option key={m.id} value={m.id}>{m.name} - {formatCurrency(m.price)}</option>
                    ))}
                  </select>
                  <button onClick={handleAddItem} className="bg-slate-800 text-white px-4 rounded hover:bg-slate-900">Add</button>
                </div>

                <div className="mt-4">
                   <label className="block text-sm font-medium mb-2">Payment Method</label>
                   <div className="grid grid-cols-3 gap-2">
                      {Object.values(PaymentMethod).map(m => (
                        <button 
                          key={m} 
                          onClick={() => setPaymentMethod(m)}
                          className={`p-2 text-sm border rounded ${paymentMethod === m ? 'bg-blue-50 border-blue-500 text-blue-700' : 'hover:bg-slate-50'}`}
                        >
                          {m}
                        </button>
                      ))}
                   </div>
                </div>
              </div>

              {/* Right Column: Summary */}
              <div className="bg-slate-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-4 text-slate-700">Order Summary</h4>
                <div className="space-y-2 mb-4 max-h-60 overflow-y-auto">
                  {cart.length === 0 && <p className="text-slate-400 text-sm text-center py-4">Cart is empty</p>}
                  {cart.map(item => (
                    <div key={item.menuItemId} className="flex justify-between items-center bg-white p-2 rounded shadow-sm">
                      <div>
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-slate-500">{item.quantity} x {formatCurrency(item.price)}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="font-semibold text-sm">{formatCurrency(item.quantity * item.price)}</span>
                        <button onClick={() => handleRemoveItem(item.menuItemId)} className="text-red-400 hover:text-red-600">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatCurrency(calculateTotal().subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>VAT ({businessProfile.vatPercentage}%)</span>
                    <span>{formatCurrency(calculateTotal().vat)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t text-slate-900">
                    <span>Total</span>
                    <span>{formatCurrency(calculateTotal().grandTotal)}</span>
                  </div>
                </div>

                <button 
                  onClick={handleSubmitOrder}
                  disabled={cart.length === 0}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg mt-6 font-semibold disabled:bg-slate-300 disabled:cursor-not-allowed hover:bg-blue-700 transition"
                >
                  Complete Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Orders List */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-600 text-xs uppercase font-semibold">
            <tr>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Waiter</th>
              <th className="px-6 py-4">Table</th>
              <th className="px-6 py-4 text-right">Total</th>
              <th className="px-6 py-4 text-center">Payment</th>
              <th className="px-6 py-4 text-center">Status</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {orders.map(order => (
              <tr key={order.id} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4 font-mono text-slate-500">#{order.id}</td>
                <td className="px-6 py-4">{formatDate(order.date)}</td>
                <td className="px-6 py-4">{order.waiter || '-'}</td>
                <td className="px-6 py-4">{order.tableNumber || 'Takeout'}</td>
                <td className="px-6 py-4 text-right font-medium">{formatCurrency(order.grandTotal)}</td>
                <td className="px-6 py-4 text-center">
                  <span className="px-2 py-1 bg-slate-100 rounded text-xs border border-slate-200">{order.paymentMethod}</span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${order.status === OrderStatus.COMPLETED ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button className="text-slate-400 hover:text-blue-600"><Printer size={16} /></button>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={8} className="px-6 py-12 text-center text-slate-400">No orders found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;
