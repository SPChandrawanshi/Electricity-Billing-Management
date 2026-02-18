import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { bills } from '../../data/bills';
import { CreditCard, CheckCircle, Clock, History, AlertCircle, ChevronRight, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Payments = () => {
  const [activeTab, setActiveTab] = useState('pending');
  const pendingBills = bills.filter(b => b.status === 'Pending' && (b.consumerId === 1 || b.consumerId === 5));
  const paidBills = bills.filter(b => b.status === 'Paid' && (b.consumerId === 1 || b.consumerId === 5));

  const handlePay = (billId) => {
    alert(`Initiating payment for Bill #${billId}...`);
  };

  const handleDownloadReceipt = (id) => {
      alert(`Downloading receipt for transaction TXN-${id}...`);
  }

  return (
    <div className="space-y-8 pb-10 min-h-screen">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Payments & Transactions</h2>
        <p className="text-gray-500 mt-1">Manage your bills and view payment history.</p>
      </div>

      {/* Payment Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-300/50 border border-transparent hover:border-blue-400 cursor-pointer group">
           <div className="relative z-10 flex justify-between items-start">
              <div>
                 <p className="text-blue-100 font-medium mb-1 group-hover:text-white transition-colors">Total Pending</p>
                 <h3 className="text-3xl font-bold">
                    ${pendingBills.reduce((acc, curr) => acc + curr.amount, 0).toFixed(2)}
                 </h3>
              </div>
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl group-hover:bg-white/30 transition-colors">
                 <Clock size={24} className="text-white" />
              </div>
           </div>
           <div className="mt-6 flex items-center text-sm text-blue-100 group-hover:text-white transition-colors">
              <AlertCircle size={14} className="mr-1.5" />
              <span>{pendingBills.length} bills waiting for payment</span>
           </div>
           {/* Decorative circles */}
           <div className="absolute -top-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors"></div>
           <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/5 rounded-full blur-xl"></div>
        </div>

        <div className="relative overflow-hidden bg-white rounded-2xl p-6 border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-green-400 cursor-pointer group">
           <div className="flex justify-between items-start">
              <div>
                 <p className="text-gray-500 font-medium mb-1 group-hover:text-green-600 transition-colors">Total Paid (YTD)</p>
                 <h3 className="text-3xl font-bold text-gray-800 group-hover:text-green-700 transition-colors">
                    ${paidBills.reduce((acc, curr) => acc + curr.amount, 0).toFixed(2)}
                 </h3>
              </div>
              <div className="p-3 bg-green-50 rounded-xl group-hover:bg-green-100 transition-colors">
                 <CheckCircle size={24} className="text-green-600" />
              </div>
           </div>
           <div className="mt-6 flex items-center text-sm text-green-600 font-medium bg-green-50 w-fit px-3 py-1 rounded-full group-hover:bg-green-100 transition-colors">
              <History size={14} className="mr-1.5" />
              <span>Last payment received 25 Oct</span>
           </div>
        </div>
      </div>

      {/* Tabs Layout */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Tab Headers */}
        <div className="flex border-b border-gray-100">
          <button
            className={`flex-1 flex items-center justify-center py-4 text-sm font-medium transition-all relative ${
              activeTab === 'pending'
                ? 'text-primary bg-primary/5'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('pending')}
          >
            <CreditCard size={18} className="mr-2" />
            Pending Bills
            {pendingBills.length > 0 && (
               <span className="ml-2 bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full font-bold">
                  {pendingBills.length}
               </span>
            )}
            {activeTab === 'pending' && (
               <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
          <button
            className={`flex-1 flex items-center justify-center py-4 text-sm font-medium transition-all relative ${
              activeTab === 'history'
                ? 'text-primary bg-primary/5'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('history')}
          >
            <History size={18} className="mr-2" />
            Payment History
             {activeTab === 'history' && (
               <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 bg-gray-50/30">
          <AnimatePresence mode="wait">
            {activeTab === 'pending' && (
              <motion.div
                key="pending"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {pendingBills.length > 0 ? (
                  pendingBills.map(bill => (
                    <div key={bill.id} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-blue-400 hover:-translate-y-1 flex flex-col md:flex-row justify-between items-center gap-4 group cursor-pointer">
                      <div className="flex items-center gap-4 w-full">
                        <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-500 shrink-0 group-hover:scale-110 group-hover:bg-red-100 transition-all duration-300">
                          <AlertCircle size={24} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                             <h4 className="font-bold text-gray-800 text-lg group-hover:text-primary transition-colors">Bill for {bill.month}</h4>
                             <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded font-bold uppercase tracking-wide">Due</span>
                          </div>
                          <p className="text-sm text-gray-500 flex items-center">
                             Due Date: <span className="text-gray-700 font-medium ml-1">{bill.dueDate}</span>
                             <span className="mx-2 text-gray-300">|</span>
                             Units: {bill.units} kWh
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-gray-100 pt-4 md:pt-0 mt-2 md:mt-0">
                        <div className="text-right mr-4">
                           <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-0.5">Amount Due</p>
                           <p className="text-2xl font-bold text-gray-800 group-hover:text-primary transition-colors">${bill.amount.toFixed(2)}</p>
                        </div>
                        <Button className="pl-6 pr-4 shadow-lg shadow-primary/20 hover:shadow-primary/40 transform hover:scale-105 transition-all" onClick={(e) => { e.stopPropagation(); handlePay(bill.id); }}>
                           Pay Now <ChevronRight size={16} className="ml-2" />
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-200">
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                       <CheckCircle size={32} className="text-green-500" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">All caught up!</h3>
                    <p className="text-gray-500 max-w-xs mx-auto">Great job! You have no pending bills at the moment.</p>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'history' && (
              <motion.div
                key="history"
                 initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
               <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                       <thead className="bg-gray-50/50 border-b border-gray-100 text-gray-500 text-xs font-semibold uppercase tracking-wider">
                          <tr>
                             <th className="py-4 px-6">Transaction Date</th>
                             <th className="py-4 px-6">Transaction ID</th>
                             <th className="py-4 px-6">Bill Month</th>
                             <th className="py-4 px-6">Amount</th>
                             <th className="py-4 px-6">Status</th>
                             <th className="py-4 px-6 text-right">Receipt</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-gray-50">
                          {paidBills.map((bill, index) => (
                             <tr key={bill.id} className="hover:bg-blue-50/30 transition-colors group cursor-default">
                                <td className="py-4 px-6 text-sm text-gray-600">
                                   <div className="font-medium text-gray-800">25 Oct, 2023</div>
                                   <div className="text-xs text-gray-400">10:4{index} AM</div>
                                </td>
                                <td className="py-4 px-6 text-sm font-mono text-gray-500 bg-gray-50/30 w-fit rounded block my-2 mx-6 group-hover:bg-white transition-colors">TXN-{bill.id}99</td>
                                <td className="py-4 px-6 text-sm font-medium text-gray-800">Oct 2023</td>
                                <td className="py-4 px-6 text-sm font-bold text-gray-800">${bill.amount.toFixed(2)}</td>
                                <td className="py-4 px-6">
                                   <span className="bg-green-100 text-green-700 text-xs px-2.5 py-1 rounded-full font-bold flex items-center w-fit gap-1">
                                      <CheckCircle size={12} /> Success
                                   </span>
                                </td>
                                <td className="py-4 px-6 text-right">
                                   <button 
                                      onClick={() => handleDownloadReceipt(bill.id)}
                                      className="p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-full transition-colors transform hover:scale-110"
                                      title="Download Receipt"
                                   >
                                      <Download size={18} />
                                   </button>
                                </td>
                             </tr>
                          ))}
                          {/* Mock Failed Transaction for UI demo */}
                           <tr className="hover:bg-red-50/10 transition-colors cursor-default">
                                <td className="py-4 px-6 text-sm text-gray-600">
                                   <div className="font-medium text-gray-800">10 Sep, 2023</div>
                                   <div className="text-xs text-gray-400">09:15 AM</div>
                                </td>
                                <td className="py-4 px-6 text-sm font-mono text-gray-500 bg-gray-50/30 w-fit rounded block my-2 mx-6">TXN-FAILED-01</td>
                                <td className="py-4 px-6 text-sm font-medium text-gray-800">Sep 2023</td>
                                <td className="py-4 px-6 text-sm font-bold text-gray-800">$120.00</td>
                                <td className="py-4 px-6">
                                   <span className="bg-red-100 text-red-700 text-xs px-2.5 py-1 rounded-full font-bold flex items-center w-fit gap-1">
                                      <AlertCircle size={12} /> Failed
                                   </span>
                                </td>
                                <td className="py-4 px-6 text-right">
                                   <span className="text-gray-300 text-xs italic">N/A</span>
                                </td>
                             </tr>
                       </tbody>
                    </table>
                 </div>
               </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
export default Payments;
