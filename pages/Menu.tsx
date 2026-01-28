import React from 'react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/helpers';
import { Edit, EyeOff, Eye } from 'lucide-react';

const Menu: React.FC = () => {
  const { menu } = useStore();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Menu Management</h2>
        <button className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-900">
          Add New Item
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-600 text-xs uppercase font-semibold">
            <tr>
              <th className="px-6 py-4">Item Name</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Linked Recipe</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {menu.map(item => (
              <tr key={item.id} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4 font-medium">{item.name}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-slate-100 rounded text-xs">{item.category}</span>
                </td>
                <td className="px-6 py-4 font-semibold text-slate-900">{formatCurrency(item.price)}</td>
                <td className="px-6 py-4">
                   {item.available ? (
                     <span className="text-green-600 flex items-center space-x-1 text-xs font-bold"><Eye size={14}/> <span>Active</span></span>
                   ) : (
                     <span className="text-red-500 flex items-center space-x-1 text-xs font-bold"><EyeOff size={14}/> <span>Hidden</span></span>
                   )}
                </td>
                <td className="px-6 py-4">
                  {item.recipe ? (
                     <span className="text-blue-600 text-xs font-medium cursor-pointer hover:underline">{item.recipe.length} ingredients</span>
                  ) : (
                     <span className="text-slate-400 text-xs">Not linked</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  <button className="text-slate-400 hover:text-blue-600"><Edit size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Menu;
