import React, { useState } from 'react';
import { consumers } from '../../data/consumers';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import { Search, MapPin, Zap } from 'lucide-react';

const ConsumerSearch = () => {
  const [query, setQuery] = useState('');

  const results = consumers.filter(c => 
    c.name.toLowerCase().includes(query.toLowerCase()) || c.meterNumber.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Consumers Directory</h2>
      
      <div className="relative mb-8">
        <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
        <Input 
          className="pl-12 py-3 text-lg rounded-xl shadow-sm border-gray-200 focus:shadow-md transition-shadow" 
          placeholder="Search by Name, Meter No, or Phone..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map(c => (
          <Card key={c.id} className="hover:-translate-y-1 transition-transform cursor-pointer border-l-4 border-l-primary/50">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <Zap size={24} />
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${c.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {c.status}
              </span>
            </div>
            <h3 className="font-bold text-gray-800 text-lg">{c.name}</h3>
            <p className="font-mono text-sm text-gray-500 mb-4 bg-gray-50 inline-block px-2 py-1 rounded mt-1">{c.meterNumber}</p>
            
            <div className="space-y-2 pt-4 border-t border-gray-100">
               <div className="flex items-center text-sm text-gray-600">
                 <MapPin size={16} className="mr-2 text-gray-400" />
                 {c.address}
               </div>
               {/* Add more details if available in data, e.g. Phone */}
            </div>
          </Card>
        ))}
        {results.length === 0 && (
          <div className="col-span-full text-center text-gray-500 py-10">
            No consumers found matching "{query}"
          </div>
        )}
      </div>
    </div>
  );
};

export default ConsumerSearch;
