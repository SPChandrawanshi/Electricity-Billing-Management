import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { FileText, Download, Eye } from 'lucide-react';
import { consumers } from '../../data/consumers';

const Billing = () => {
  const [selectedConsumer, setSelectedConsumer] = useState('');
  const [currentReading, setCurrentReading] = useState('');
  const [previousReading, setPreviousReading] = useState(1200); // Mock previous
  const [dueDate, setDueDate] = useState('');

  const units = currentReading ? parseInt(currentReading) - previousReading : 0;
  const ratePerUnit = 6;
  const amount = units * ratePerUnit;
  const tax = amount * 0.05;
  const total = amount + tax;

  const handlePreview = () => {
    if (!selectedConsumer || !currentReading || !dueDate) {
      alert("Please fill in all fields correctly.");
      return;
    }
    if (units < 0) {
      alert("Current reading cannot be less than previous reading.");
      return;
    }
    alert(`Preview Bill for Consumer ID: ${selectedConsumer}\nUnits: ${units}\nTotal: $${total.toFixed(2)}`);
  };

  const handleGenerate = () => {
    if (!selectedConsumer || !currentReading || !dueDate) {
      alert("Please fill in all fields correctly.");
      return;
    }
    if (units < 0) {
      alert("Current reading cannot be less than previous reading.");
      return;
    }
    alert(`Bill Generated Successfully!\nConsumer ID: ${selectedConsumer}\nAmount: $${total.toFixed(2)}`);
    // Reset form
    setSelectedConsumer('');
    setCurrentReading('');
    setDueDate('');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Generate Bill</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Section: Form */}
        <Card>
          <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Bill Details</h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Consumer</label>
              <select 
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50"
                value={selectedConsumer}
                onChange={(e) => setSelectedConsumer(e.target.value)}
              >
                <option value="">-- Select Consumer --</option>
                {consumers.map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.meterNumber})</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input 
                label="Previous Reading" 
                value={previousReading} 
                disabled 
                className="bg-gray-100" 
              />
              <Input 
                label="Current Reading" 
                type="number" 
                value={currentReading}
                onChange={(e) => setCurrentReading(e.target.value)}
                placeholder="0"
                min={previousReading}
              />
            </div>

            <Input 
              label="Units Consumed" 
              value={units > 0 ? units : 0} 
              disabled 
              className="bg-blue-50 text-blue-800 font-semibold" 
            />

            <Input 
              label="Due Date" 
              type="date" 
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </form>
        </Card>

        {/* Right Section: Summary */}
        <div className="space-y-6">
          <Card className="bg-gray-50 border-2 border-dashed border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">Bill Summary</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Units Consumed</span>
                <span className="font-medium text-gray-900">{units > 0 ? units : 0} kWh</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Rate per Unit</span>
                <span className="font-medium text-gray-900">${ratePerUnit.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                 <span className="text-gray-600">Base Amount</span>
                 <span className="font-medium text-gray-900">${(units > 0 ? amount : 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                 <span className="text-gray-600">Tax (5%)</span>
                 <span className="font-medium text-gray-900">${(units > 0 ? tax : 0).toFixed(2)}</span>
              </div>
              
              <div className="border-t border-gray-300 pt-3 flex justify-between items-center">
                 <span className="font-bold text-gray-800">Total Payable</span>
                 <span className="text-2xl font-bold text-primary">${(units > 0 ? total : 0).toFixed(2)}</span>
              </div>
              
               <div className="flex justify-between text-sm text-red-500 font-medium">
                 <span>Due Date</span>
                 <span>{dueDate || '--/--/----'}</span>
              </div>
            </div>
          </Card>

          <div className="flex gap-4">
            <Button variant="outline" className="flex-1" onClick={handlePreview}>
              <Eye size={18} className="mr-2" /> Preview
            </Button>
            <Button className="flex-1" onClick={handleGenerate}>
              <FileText size={18} className="mr-2" /> Generate Bill
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Billing;
