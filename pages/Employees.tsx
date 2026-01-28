import React from 'react';
import { useStore } from '../context/StoreContext';
import { formatCurrency, formatDate } from '../utils/helpers';
import { UserCheck, Phone, UserPlus } from 'lucide-react';

const Employees: React.FC = () => {
  const { employees } = useStore();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Employee Management</h2>
        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-2">
          <UserPlus size={18} />
          <span>Add Employee</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employees.map(emp => (
          <div key={emp.id} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start space-x-4">
             <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-xl">
               {emp.name.charAt(0)}
             </div>
             <div className="flex-1">
               <h3 className="font-bold text-slate-800">{emp.name}</h3>
               <p className="text-sm text-slate-500">{emp.position}</p>
               
               <div className="mt-4 space-y-2">
                  <div className="flex items-center text-sm text-slate-600">
                    <Phone size={14} className="mr-2"/> {emp.phone}
                  </div>
                  <div className="flex items-center text-sm text-slate-600">
                    <span className="font-medium mr-2">Salary:</span> {formatCurrency(emp.salary)}
                  </div>
                  <div className="flex items-center text-sm text-slate-600">
                     <span className="font-medium mr-2">Joined:</span> {formatDate(emp.joinDate)}
                  </div>
               </div>

               <div className="mt-4 flex space-x-2">
                 <button className="flex-1 bg-green-50 text-green-700 text-xs py-2 rounded font-semibold hover:bg-green-100 flex items-center justify-center">
                    <UserCheck size={14} className="mr-1"/> Mark Present
                 </button>
                 <button className="flex-1 bg-slate-50 text-slate-700 text-xs py-2 rounded font-semibold hover:bg-slate-100">
                    Details
                 </button>
               </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Employees;
