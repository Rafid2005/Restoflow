import React, { useState } from 'react';
import { useStore, StoreProvider } from './context/StoreContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import Inventory from './pages/Inventory';
import Menu from './pages/Menu';
import Employees from './pages/Employees';
import Finance from './pages/Finance';
import Settings from './pages/Settings';
import { Utensils, Lock, ChevronRight } from 'lucide-react';

const LoginScreen: React.FC = () => {
  const { login } = useStore();
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!login(password)) {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transform rotate-3">
             <Utensils className="text-white w-8 h-8 -rotate-3" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">RestoFlow</h1>
          <p className="text-slate-500 mt-2">Restaurant Management System</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Access PIN / Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="password"
                className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Enter admin123"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
              />
            </div>
            {error && <p className="text-red-500 text-sm mt-2">Invalid credentials. Try 'admin123'.</p>}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center bg-slate-900 text-white py-3 rounded-lg font-semibold hover:bg-slate-800 transition-all hover:scale-[1.02]"
          >
            Access Dashboard <ChevronRight className="ml-2 w-4 h-4" />
          </button>
        </form>
        
        <div className="mt-10 pt-6 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400">RestoFlow ERP v1.0</p>
          <p className="text-[10px] text-slate-300 mt-1">Designed by Afrain Kabir Rafid</p>
        </div>
      </div>
    </div>
  );
};

const MainLayout: React.FC = () => {
  const { isAuthenticated, businessProfile } = useStore();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'orders': return <Orders />;
      case 'inventory': return <Inventory />;
      case 'menu': return <Menu />;
      case 'employees': return <Employees />;
      case 'expenses': return <Finance />;
      case 'reports': return <div className="p-10 text-center text-slate-500">Reports Module Placeholder</div>;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-xl font-medium text-slate-400 capitalize">{currentPage}</h1>
          <div className="flex items-center space-x-4">
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold text-slate-800">{businessProfile.name}</p>
              <p className="text-xs text-slate-500">Admin Access</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full shadow-lg flex items-center justify-center text-white font-bold text-sm">
               {businessProfile.name.charAt(0)}
            </div>
          </div>
        </header>
        {renderPage()}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <StoreProvider>
      <MainLayout />
    </StoreProvider>
  );
};

export default App;