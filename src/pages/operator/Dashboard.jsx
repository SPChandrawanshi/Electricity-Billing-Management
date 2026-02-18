import React from 'react';
import Card from '../../components/ui/Card';
import { Users, FileText, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const StatItem = ({ title, value, icon: Icon, color }) => (
  <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100 flex-1 hover:shadow-md hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 cursor-pointer">
    <div className={`p-3 rounded-full bg-${color}-100 text-${color}-600`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-sm text-gray-500 font-medium">{title}</p>
      <h3 className="text-xl font-bold text-gray-800">{value}</h3>
    </div>
  </div>
);

const OperatorDashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Hello, Operator</h2>
        <p className="text-gray-500">Here's what's happening today.</p>
      </div>

      {/* Horizontal Analytics Layout */}
      <div className="flex flex-col md:flex-row gap-4 overflow-x-auto pb-2">
        <StatItem title="Assigned Consumers" value="450" icon={Users} color="blue" />
        <StatItem title="Bills Generated Today" value="24" icon={FileText} color="purple" />
        <StatItem title="Pending Readings" value="12" icon={Clock} color="orange" />
        <StatItem title="Collections Today" value="$1,200" icon={CheckCircle} color="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity / Tasks */}
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Pending Tasks</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg group hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-red-400"></div>
                  <div>
                    <p className="font-medium text-gray-700">Update Meter Reading</p>
                    <p className="text-xs text-gray-500">Consumer #{100 + i} • Route B</p>
                  </div>
                </div>
                <button className="text-sm text-primary font-medium hover:underline" onClick={() => alert(`Opening task for Consumer #${100 + i}`)}>Action</button>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button 
              onClick={() => alert("Navigate to Generate Bill page...")}
              className="w-full text-left px-4 py-3 rounded-lg bg-primary/5 text-primary hover:bg-primary hover:text-white transition-colors font-medium"
            >
              + Generate New Bill
            </button>
            <button 
              onClick={() => alert("Open Record Payment modal...")}
              className="w-full text-left px-4 py-3 rounded-lg bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors font-medium"
            >
              Record Payment
            </button>
            <button 
              onClick={() => alert("Navigate to Consumer Search...")}
              className="w-full text-left px-4 py-3 rounded-lg bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors font-medium"
            >
              Search Consumer
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default OperatorDashboard;
