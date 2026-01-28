import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Save, Building, Phone, MapPin, Percent, DollarSign } from 'lucide-react';
import { BusinessProfile } from '../types';

const Settings: React.FC = () => {
  const { businessProfile, updateBusinessProfile } = useStore();
  const [formData, setFormData] = useState<BusinessProfile>(businessProfile);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setFormData(businessProfile);
  }, [businessProfile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'vatPercentage' || name === 'openingBalance' ? Number(value) : value
    }));
  };

  const handleSave = () => {
    updateBusinessProfile(formData);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">System Settings</h2>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50">
          <h3 className="text-lg font-semibold text-slate-800">Business Profile</h3>
          <p className="text-sm text-slate-500">Manage your restaurant branding and details.</p>
        </div>
        
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                   <Building size={16} /> Restaurant Name
                </label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange}
                  className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                />
             </div>

             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                   <MapPin size={16} /> Address
                </label>
                <input 
                  type="text" 
                  name="address" 
                  value={formData.address} 
                  onChange={handleChange}
                  className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                />
             </div>

             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                   <Phone size={16} /> Contact Phone
                </label>
                <input 
                  type="text" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleChange}
                  className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                />
             </div>
          </div>

          <div className="space-y-4">
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                   <Percent size={16} /> VAT Percentage (%)
                </label>
                <input 
                  type="number" 
                  name="vatPercentage" 
                  value={formData.vatPercentage} 
                  onChange={handleChange}
                  className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                />
             </div>

             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                   <DollarSign size={16} /> Opening Balance
                </label>
                <input 
                  type="number" 
                  name="openingBalance" 
                  value={formData.openingBalance} 
                  onChange={handleChange}
                  className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                />
                <p className="text-xs text-slate-400 mt-1">Initial cash in hand for reports.</p>
             </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <div>
            {success && <span className="text-green-600 font-medium text-sm animate-pulse">Settings saved successfully!</span>}
          </div>
          <button 
            onClick={handleSave}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 flex items-center gap-2 transition"
          >
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </div>

      <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
        <h4 className="font-semibold text-blue-800 mb-2">About RestoFlow</h4>
        <p className="text-sm text-blue-600">
           RestoFlow is a comprehensive Restaurant ERP system designed for maximum efficiency.
           <br />
           Version 1.0.0
        </p>
        <p className="text-xs text-blue-400 mt-4">
           Founder: Afrain Kabir Rafid
        </p>
      </div>
    </div>
  );
};

export default Settings;