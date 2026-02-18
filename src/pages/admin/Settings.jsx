import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { User, Server, Zap, Bell } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile Settings', icon: User },
    { id: 'system', label: 'System', icon: Server },
    { id: 'tariff', label: 'Tariff Rates', icon: Zap },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Settings</h2>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center px-4 py-3 text-sm font-medium rounded-t-lg transition-colors border-b-2 ${
              activeTab === tab.id
                ? 'border-primary text-primary bg-primary/5'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <tab.icon size={18} className="mr-2" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <Card>
        {activeTab === 'profile' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Profile Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Admin Name" placeholder="Enter Name" defaultValue="Super Admin" />
              <Input label="Email" type="email" placeholder="Enter Email" defaultValue="admin@system.com" />
              <Input label="Phone" placeholder="Enter Phone" defaultValue="+1234567890" />
            </div>
            <div className="flex justify-end pt-4">
              <Button onClick={() => alert("Profile settings saved successfully!")}>Save Changes</Button>
            </div>
          </div>
        )}

        {activeTab === 'system' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
             <h3 className="text-lg font-bold text-gray-800 mb-4">System Settings</h3>
             <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                   <p className="font-medium text-gray-900">Maintenance Mode</p>
                   <p className="text-sm text-gray-500">Disable access for consumers during updates.</p>
                </div>
                <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out bg-gray-200 rounded-full cursor-pointer" onClick={() => alert("Maintenance mode toggled!")}>
                   <span className="absolute left-0 inline-block w-6 h-6 bg-white border border-gray-200 rounded-full shadow transform transition-transform duration-200 ease-in-out translate-x-0"></span>
                </div>
             </div>
             <div className="flex justify-end pt-4">
              <Button variant="outline" onClick={() => confirm("Are you sure you want to reset system settings?") && alert("System settings reset!")}>Reset System</Button>
            </div>
          </div>
        )}

        {activeTab === 'tariff' && (
           <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Tariff Configuration</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <Input label="Residential Rate ($/kWh)" placeholder="0.00" defaultValue="0.15" />
                 <Input label="Commercial Rate ($/kWh)" placeholder="0.00" defaultValue="0.25" />
                 <Input label="Industrial Rate ($/kWh)" placeholder="0.00" defaultValue="0.40" />
              </div>
              <div className="flex justify-end pt-4">
                <Button onClick={() => alert("Tariff rates updated successfully!")}>Update Rates</Button>
              </div>
           </div>
        )}

        {activeTab === 'notifications' && (
           <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Notification Preferences</h3>
              <div className="space-y-2">
                 {['Email Alerts for New Bills', 'SMS Notifications for Due Dates', 'System Update Alerts'].map((item, idx) => (
                    <label key={idx} className="flex items-center space-x-3 p-3 border border-gray-100 rounded-lg hover:bg-gray-50 cursor-pointer">
                       <input type="checkbox" defaultChecked className="h-4 w-4 text-primary focus:ring-primary rounded border-gray-300" />
                       <span className="text-gray-700 font-medium">{item}</span>
                    </label>
                 ))}
              </div>
              <div className="flex justify-end pt-4">
                <Button onClick={() => alert("Notification preferences saved!")}>Save Preferences</Button>
              </div>
           </div>
        )}
      </Card>
    </div>
  );
};

export default Settings;
