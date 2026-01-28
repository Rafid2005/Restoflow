import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { InventoryItem } from '../types';
import { formatCurrency, generateId } from '../utils/helpers';
import { Plus, AlertTriangle } from 'lucide-react';

const Inventory: React.FC = () => {
  const { inventory, addInventoryItem, updateInventoryStock } = useStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState<Partial<InventoryItem>>({ name: '', unit: 'kg', stock: 0, minStock: 5, avgCost: 0 });

  const handleAddItem = () => {
    if (newItem.name && newItem.stock !== undefined) {
      addInventoryItem({
        id: `inv-${generateId()}`,
        name: newItem.name,
        unit: newItem.unit || 'kg',
        stock: Number(newItem.stock),
        minStock: Number(newItem.minStock),
        avgCost: Number(newItem.avgCost)
      });
      setShowAddModal(false);
      setNewItem({ name: '', unit: 'kg', stock: 0, minStock: 5, avgCost: 0 });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-slate-800">Inventory & Bazaar</h2>
           <p className="text-slate-500 text-sm">Track raw materials and purchase costs</p>
        </div>
        
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 flex items-center space-x-2"
        >
          <Plus size={18} />
          <span>Add Bazaar Item</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {inventory.map(item => (
          <div key={item.id} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm relative overflow-hidden">
            {item.stock <= item.minStock && (
              <div className="absolute top-0 right-0 bg-red-500 text-white text-xs px-2 py-1 rounded-bl">Low Stock</div>
            )}
            <h3 className="font-bold text-slate-800 text-lg">{item.name}</h3>
            <div className="mt-4 flex justify-between items-end">
              <div>
                <p className="text-xs text-slate-500 uppercase">Stock Level</p>
                <p className={`text-2xl font-bold ${item.stock <= item.minStock ? 'text-red-600' : 'text-slate-700'}`}>
                  {item.stock} <span className="text-sm font-normal text-slate-400">{item.unit}</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Avg Cost</p>
                <p className="font-medium text-slate-700">{formatCurrency(item.avgCost)}</p>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between">
              <button 
                onClick={() => updateInventoryStock(item.id, 1, false)}
                className="text-xs bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded text-slate-600"
              >
                - Adjust
              </button>
              <button 
                 onClick={() => updateInventoryStock(item.id, 10, true)}
                 className="text-xs bg-emerald-50 hover:bg-emerald-100 px-3 py-1 rounded text-emerald-700"
              >
                + Restock
              </button>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 shadow-xl">
             <h3 className="text-lg font-bold mb-4">Add New Bazaar Item</h3>
             <div className="space-y-3">
               <input 
                 className="w-full border p-2 rounded" 
                 placeholder="Item Name" 
                 value={newItem.name} 
                 onChange={e => setNewItem({...newItem, name: e.target.value})} 
               />
               <div className="flex space-x-2">
                 <input 
                   className="w-full border p-2 rounded" 
                   type="number" 
                   placeholder="Initial Qty" 
                   value={newItem.stock} 
                   onChange={e => setNewItem({...newItem, stock: Number(e.target.value)})} 
                 />
                 <select 
                    className="w-full border p-2 rounded"
                    value={newItem.unit}
                    onChange={e => setNewItem({...newItem, unit: e.target.value})}
                 >
                   <option value="kg">kg</option>
                   <option value="pcs">pcs</option>
                   <option value="liter">liter</option>
                   <option value="box">box</option>
                 </select>
               </div>
               <input 
                 className="w-full border p-2 rounded" 
                 type="number" 
                 placeholder="Cost Per Unit" 
                 value={newItem.avgCost} 
                 onChange={e => setNewItem({...newItem, avgCost: Number(e.target.value)})} 
               />
               <input 
                 className="w-full border p-2 rounded" 
                 type="number" 
                 placeholder="Min Alert Qty" 
                 value={newItem.minStock} 
                 onChange={e => setNewItem({...newItem, minStock: Number(e.target.value)})} 
               />
               <button onClick={handleAddItem} className="w-full bg-emerald-600 text-white py-2 rounded font-medium mt-2">Save to Inventory</button>
               <button onClick={() => setShowAddModal(false)} className="w-full text-slate-500 py-2 text-sm">Cancel</button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
