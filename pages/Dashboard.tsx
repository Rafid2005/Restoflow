import React from 'react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/helpers';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, AlertTriangle, Wallet } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { orders, ledger, employees, inventory } = useStore();

  const today = new Date().toISOString().split('T')[0];
  const todayOrders = orders.filter(o => o.date.startsWith(today));
  const todayRevenue = todayOrders.reduce((sum, o) => sum + o.grandTotal, 0);

  const cashBalance = ledger.reduce((sum, entry) => entry.type === 'CASH' ? sum + entry.amount : sum, 0);
  const mfsBalance = ledger.reduce((sum, entry) => entry.type === 'MFS' ? sum + entry.amount : sum, 0);

  const lowStockItems = inventory.filter(i => i.stock <= i.minStock).length;

  const salesData = orders.slice(0, 7).map(o => ({
    time: o.date.split('T')[1].substring(0, 5),
    amount: o.grandTotal
  })).reverse();

  const pieData = [
    { name: 'Cash', value: ledger.filter(l => l.type === 'CASH' && l.amount > 0).reduce((a, b) => a + b.amount, 0) },
    { name: 'MFS', value: ledger.filter(l => l.type === 'MFS' && l.amount > 0).reduce((a, b) => a + b.amount, 0) },
    { name: 'Bank', value: ledger.filter(l => l.type === 'BANK' && l.amount > 0).reduce((a, b) => a + b.amount, 0) },
  ];
  
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Today's Revenue</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">{formatCurrency(todayRevenue)}</h3>
            </div>
            <div className="p-2 bg-green-100 rounded-lg text-green-600">
              <TrendingUp size={20} />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-2">{todayOrders.length} orders today</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Cash in Hand</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">{formatCurrency(cashBalance)}</h3>
            </div>
            <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
              <Wallet size={20} />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-2">MFS: {formatCurrency(mfsBalance)}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Inventory Alert</p>
              <h3 className="text-2xl font-bold text-red-600 mt-1">{lowStockItems} Items</h3>
            </div>
            <div className="p-2 bg-red-100 rounded-lg text-red-600">
              <AlertTriangle size={20} />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-2">Below minimum stock</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Staff</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">{employees.length}</h3>
            </div>
            <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
              <Users size={20} />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-2">Active employees</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Recent Sales Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Line type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Income Source Split</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center space-x-4 text-sm mt-4">
               <div className="flex items-center"><div className="w-3 h-3 bg-[#0088FE] rounded-full mr-2"></div>Cash</div>
               <div className="flex items-center"><div className="w-3 h-3 bg-[#00C49F] rounded-full mr-2"></div>MFS</div>
               <div className="flex items-center"><div className="w-3 h-3 bg-[#FFBB28] rounded-full mr-2"></div>Bank</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
