import React from 'react';
import Card from '../../components/ui/Card';
import { Users, FileText, CheckCircle, Clock, ArrowUp, ArrowDown } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 2000 },
  { name: 'Apr', revenue: 2780 },
  { name: 'May', revenue: 1890 },
  { name: 'Jun', revenue: 2390 },
  { name: 'Jul', revenue: 3490 },
];

const StatCard = ({ title, value, change, icon: Icon, color }) => (
  <Card className="flex flex-col justify-between h-full border-l-4" style={{ borderLeftColor: color }}>
    <div className="flex justify-between items-start mb-2">
      <div className={`p-2 rounded-lg bg-gray-50 text-gray-600`}>
        <Icon size={24} />
      </div>
      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${change >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
        {change >= 0 ? '+' : ''}{change}%
      </span>
    </div>
    <div>
      <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
      <h2 className="text-2xl font-bold text-gray-800">{value}</h2>
    </div>
  </Card>
);

const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Consumers" value="1,245" change={12} icon={Users} color="#01a3a4" />
        <StatCard title="Total Bills" value="856" change={5} icon={FileText} color="#0984e3" />
        <StatCard title="Paid Amount" value="$45,200" change={8} icon={CheckCircle} color="#00b894" />
        <StatCard title="Pending Amount" value="$12,450" change={-2} icon={Clock} color="#d63031" />
      </div>

      {/* Revenue Chart */}
      <Card className="h-96 w-full">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Revenue Overview</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" axisLine={false} tickLine={false} dy={10} />
            <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
            <Tooltip 
              cursor={{ fill: '#f5f6fa' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
            <Bar dataKey="revenue" fill="#01a3a4" radius={[4, 4, 0, 0]} barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Bottom Split Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Payments */}
        <Card>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-800">Recent Payments</h3>
            <button className="text-sm text-primary hover:underline">View All</button>
          </div>
          <div className="space-y-3">
             {[1, 2, 3, 4].map((i) => (
               <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-100">
                 <div className="flex items-center space-x-3">
                   <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                     <CheckCircle size={16} />
                   </div>
                   <div>
                     <p className="font-semibold text-gray-800 text-sm truncate max-w-[120px]">Consumer #{1000 + i}</p>
                     <p className="text-xs text-gray-500">Today, 10:23 AM</p>
                   </div>
                 </div>
                 <span className="font-bold text-gray-800">$120.00</span>
               </div>
             ))}
          </div>
        </Card>

        {/* Recent Complaints */}
        <Card>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-800">Recent Complaints</h3>
            <button className="text-sm text-primary hover:underline">View All</button>
          </div>
          <div className="space-y-3">
             {[1, 2, 3].map((i) => (
               <div key={i} className="p-3 bg-red-50 rounded-lg border border-red-100">
                 <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-semibold bg-white text-red-500 px-2 py-0.5 rounded border border-red-100">Pending</span>
                    <span className="text-xs text-gray-500">2h ago</span>
                 </div>
                 <p className="font-semibold text-gray-800 text-sm">Meter Not Working</p>
                 <p className="text-xs text-gray-600 mt-1">Consumer: John Doe (ID: 402)</p>
               </div>
             ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
