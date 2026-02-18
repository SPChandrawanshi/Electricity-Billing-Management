import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { bills } from '../../data/bills';
import { Zap, Calendar, CreditCard, Download, ArrowRight } from 'lucide-react';

const ConsumerDashboard = () => {
    const payments = [
        { id: 'TXN-1002', date: '25 Oct, 2023', amount: 145.00, method: 'UPI', status: 'Success' },
        { id: 'TXN-0998', date: '28 Sep, 2023', amount: 150.00, method: 'Card', status: 'Success' },
    ];

    const handleDownloadInvoice = (bill) => {
        alert(`Downloading Invoice for ${bill.month}...\nAmount: $${bill.amount}`);
        // In a real app, this would trigger a backend API call or generating a PDF.
    };

  return (
    <div className="space-y-8">
      {/* Welcome & Stats Row */}
      {/* Welcome & Stats Row */}
      <div>
         <h2 className="text-2xl font-bold text-gray-800">Welcome, Raj</h2>
         <p className="text-gray-500 mb-6">Consumer ID: 1001 • Residential</p>

         <div className="flex flex-col md:grid md:grid-cols-3 gap-6">
            <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 flex items-center space-x-4 min-w-[260px]">
               <div className="p-3 bg-primary text-white rounded-lg shadow-md shadow-primary/30 shrink-0">
                  <Zap size={24} />
               </div>
               <div className="min-w-0">
                  <p className="text-sm text-gray-500 font-medium truncate">Current Bill Due</p>
                  <h3 className="text-2xl font-bold text-gray-800 truncate">$154.50</h3>
               </div>
            </div>
            
            <div className="bg-red-50 p-4 rounded-xl border border-red-100 flex items-center space-x-4 min-w-[260px]">
               <div className="p-3 bg-red-100 text-red-600 rounded-lg shrink-0">
                  <Calendar size={24} />
               </div>
               <div className="min-w-0">
                  <p className="text-sm text-gray-500 font-medium truncate">Due Date</p>
                  <h3 className="text-2xl font-bold text-gray-800 truncate">15 Nov, 2023</h3>
               </div>
            </div>

            <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex items-center space-x-4 min-w-[260px]">
               <div className="p-3 bg-green-100 text-green-600 rounded-lg shrink-0">
                  <CreditCard size={24} />
               </div>
               <div className="min-w-0">
                  <p className="text-sm text-gray-500 font-medium truncate">Last Payment</p>
                  <h3 className="text-2xl font-bold text-gray-800 truncate">$145.00</h3>
               </div>
            </div>
         </div>
      </div>

      {/* My Bills (Card View) */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">My Bills</h3>
          <button className="text-primary text-sm hover:underline flex items-center">
            View All <ArrowRight size={14} className="ml-1"/>
          </button>
        </div>
        
        {/* Horizontal Scrollable Cards Container */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
           {bills.slice(0, 3).map((bill) => (
             <Card key={bill.id} className="min-w-[85vw] md:min-w-[300px] snap-center hover:shadow-lg transition-shadow border-t-4 border-t-primary">
                <div className="flex justify-between items-start mb-4">
                   <div>
                      <p className="text-gray-500 text-sm">Bill Month</p>
                      <h4 className="font-bold text-gray-800">Nov 2023</h4>
                   </div>
                   <span className={`px-2 py-1 text-xs rounded-full font-semibold ${bill.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {bill.status}
                   </span>
                </div>
                
                <div className="space-y-2 mb-4">
                   <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Units</span>
                      <span className="font-medium">{bill.units} kWh</span>
                   </div>
                   <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Amount</span>
                      <span className="font-bold text-gray-800">${bill.amount}</span>
                   </div>
                   <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Due Date</span>
                      <span className="font-medium text-red-500">{bill.dueDate}</span>
                   </div>
                </div>

                <Button variant="outline" size="sm" className="w-full" onClick={() => handleDownloadInvoice(bill)}>
                   <Download size={14} className="mr-2" /> Download Invoice
                </Button>
             </Card>
           ))}
        </div>
      </div>

      {/* Payment History Table */}
      <Card>
         <h3 className="text-lg font-bold text-gray-800 mb-4">Payment History</h3>
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="border-b border-gray-100 text-gray-500 text-sm">
                     <th className="py-3 px-2 font-medium">Transaction ID</th>
                     <th className="py-3 px-2 font-medium">Date</th>
                     <th className="py-3 px-2 font-medium">Amount</th>
                     <th className="py-3 px-2 font-medium">Method</th>
                     <th className="py-3 px-2 font-medium">Status</th>
                  </tr>
               </thead>
               <tbody>
                  {payments.map(idx => (
                     <tr key={idx.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors text-sm text-gray-800">
                        <td className="py-3 px-2 font-mono text-gray-600">{idx.id}</td>
                        <td className="py-3 px-2">{idx.date}</td>
                        <td className="py-3 px-2 font-bold">${idx.amount.toFixed(2)}</td>
                        <td className="py-3 px-2">{idx.method}</td>
                        <td className="py-3 px-2">
                           <span className="text-green-600 flex items-center text-xs font-semibold bg-green-50 px-2 py-1 rounded-full w-fit">
                              <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                              {idx.status}
                           </span>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </Card>
    </div>
  );
};

export default ConsumerDashboard;
