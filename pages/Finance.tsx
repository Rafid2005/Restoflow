import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatCurrency, formatDate } from '../utils/helpers';
import { PaymentMethod } from '../types';

const Finance: React.FC = () => {
  const { expenses, ledger, addExpense } = useStore();
  const [tab, setTab] = useState<'expenses' | 'ledger' | 'dues'>('expenses');
  
  // Expense Form
  const [expCategory, setExpCategory] = useState('');
  const [expAmount, setExpAmount] = useState('');
  const [expNote, setExpNote] = useState('');

  const handleAddExpense = () => {
    if (!expCategory || !expAmount) return;
    addExpense({
      id: Math.random().toString(36),
      date: new Date().toISOString(),
      category: expCategory,
      amount: Number(expAmount),
      notes: expNote,
      paymentMethod: PaymentMethod.CASH,
      isRecurring: false
    });
    setExpCategory('');
    setExpAmount('');
    setExpNote('');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Financial Operations</h2>
        <div className="bg-white rounded-lg p-1 shadow-sm border border-slate-200">
          {['expenses', 'ledger', 'dues'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t as any)}
              className={`px-4 py-2 rounded text-sm font-medium capitalize transition-colors ${tab === t ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-900'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === 'expenses' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           {/* Add Expense */}
           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-fit">
              <h3 className="font-bold text-lg mb-4">Record Expense</h3>
              <div className="space-y-4">
                 <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Category</label>
                    <select className="w-full border p-2 rounded" value={expCategory} onChange={e => setExpCategory(e.target.value)}>
                      <option value="">Select Category</option>
                      <option value="Rent">Rent</option>
                      <option value="Utilities">Utilities</option>
                      <option value="Maintenance">Maintenance</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Salary">Salary Payment</option>
                      <option value="Bazaar">Raw Material Purchase</option>
                    </select>
                 </div>
                 <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Amount</label>
                    <input className="w-full border p-2 rounded" type="number" value={expAmount} onChange={e => setExpAmount(e.target.value)} />
                 </div>
                 <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Note</label>
                    <textarea className="w-full border p-2 rounded" rows={3} value={expNote} onChange={e => setExpNote(e.target.value)}></textarea>
                 </div>
                 <button onClick={handleAddExpense} className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 font-medium">Record Expense</button>
              </div>
           </div>

           {/* Expense List */}
           <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
             <table className="w-full text-left">
               <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
                 <tr>
                   <th className="px-6 py-4">Date</th>
                   <th className="px-6 py-4">Category</th>
                   <th className="px-6 py-4">Note</th>
                   <th className="px-6 py-4 text-right">Amount</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100 text-sm">
                 {expenses.map(exp => (
                   <tr key={exp.id}>
                     <td className="px-6 py-4">{formatDate(exp.date)}</td>
                     <td className="px-6 py-4"><span className="px-2 py-1 bg-red-50 text-red-600 rounded text-xs font-bold">{exp.category}</span></td>
                     <td className="px-6 py-4 text-slate-500">{exp.notes || '-'}</td>
                     <td className="px-6 py-4 text-right font-medium">{formatCurrency(exp.amount)}</td>
                   </tr>
                 ))}
                 {expenses.length === 0 && <tr><td colSpan={4} className="p-6 text-center text-slate-400">No expenses recorded yet.</td></tr>}
               </tbody>
             </table>
           </div>
        </div>
      )}

      {tab === 'ledger' && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
             <p className="text-sm text-slate-500">Live Cash Flow Statement</p>
          </div>
          <table className="w-full text-left">
            <thead className="text-slate-600 text-xs uppercase bg-white border-b">
              <tr>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4 text-right">Credit/Debit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm font-mono">
              {ledger.map(entry => (
                <tr key={entry.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-slate-500">{formatDate(entry.date)}</td>
                  <td className="px-6 py-4">{entry.description}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded border ${entry.type === 'MFS' ? 'bg-pink-50 border-pink-200 text-pink-600' : 'bg-slate-100 border-slate-200'}`}>{entry.type}</span>
                  </td>
                  <td className={`px-6 py-4 text-right font-bold ${entry.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {entry.amount > 0 ? '+' : ''}{formatCurrency(entry.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      {tab === 'dues' && (
          <div className="text-center py-20 bg-white rounded-xl border border-slate-100">
              <p className="text-slate-400">Due management module placeholder.</p>
              <p className="text-xs text-slate-300 mt-2">Manage Supplier Dues, Salary Dues here.</p>
          </div>
      )}
    </div>
  );
};

export default Finance;
