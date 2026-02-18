import React, { useState, useEffect } from 'react'; // Reusing logic but different UI structure if possible, or just similar
import { consumers } from '../../data/consumers';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import { Search } from 'lucide-react';

const GenerateBill = () => {
   const [search, setSearch] = useState('');
   const [selected, setSelected] = useState(null);
   const [reading, setReading] = useState('');
   
   const filtered = consumers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.meterNumber.toLowerCase().includes(search.toLowerCase()));

   return (
     <div className="w-full">
       <h2 className="text-2xl font-bold text-gray-800 mb-6">Generate Bill</h2>
       
       {!selected ? (
         <Card>
           <h3 className="font-semibold mb-4">Step 1: Select Consumer</h3>
           <div className="relative mb-4">
             <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
             <Input 
               placeholder="Search Consumer Name or Meter Number..." 
               className="pl-10"
               value={search}
               onChange={(e) => setSearch(e.target.value)}
             />
           </div>
           
           <div className="space-y-2 max-h-60 overflow-y-auto">
             {filtered.map(c => (
                <div key={c.id} className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer flex justify-between items-center" onClick={() => setSelected(c)}>
                  <div className="min-w-0 pr-2">
                    <p className="font-medium text-gray-800 truncate">{c.name}</p>
                    <p className="text-xs text-gray-500 truncate">{c.meterNumber}</p>
                  </div>
                  <Button size="sm" variant="outline" className="shrink-0">Select</Button>
                </div>
             ))}
           </div>
         </Card>
       ) : (
         <Card>
            <div className="flex justify-between items-start mb-6 border-b pb-4">
              <div>
                <h3 className="font-bold text-lg text-gray-800">{selected.name}</h3>
                <p className="text-sm text-gray-500">{selected.meterNumber}</p>
              </div>
              <Button size="sm" variant="ghost" onClick={() => setSelected(null)}>Change</Button>
            </div>

            <form className="space-y-4">
              <Input label="Previous Reading" value="1200" disabled className="bg-gray-100" />
              <Input 
                label="Current Reading" 
                type="number" 
                value={reading} 
                onChange={(e) => setReading(e.target.value)}
                placeholder="Enter current meter reading"
              />
              
              {reading && (
                <div className="bg-green-50 p-4 rounded-lg flex justify-between items-center">
                  <span className="text-green-800 font-medium">Estimated Bill Amount</span>
                  <span className="text-xl font-bold text-green-700">${((reading - 1200) * 5).toFixed(2)}</span>
                </div>
              )}

              <Button className="w-full">Submit & Print</Button>
            </form>
         </Card>
       )}
     </div>
   );
};

export default GenerateBill;
