import React, { useState } from 'react';
import { payments as initialPayments } from '../../data/payments';
import Table, { TableRow, TableCell } from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import { Plus, Search, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const Payments = () => {
  const [payments, setPayments] = useState(initialPayments);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Paid': return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 flex items-center w-fit"><CheckCircle size={12} className="mr-1"/> Paid</span>;
      case 'Pending': return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-700 flex items-center w-fit"><Clock size={12} className="mr-1"/> Pending</span>;
      case 'Overdue': return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 flex items-center w-fit"><AlertCircle size={12} className="mr-1"/> Overdue</span>;
      default: return null;
    }
  };

  const filteredPayments = payments.filter(p => 
    p.consumerName.toLowerCase().includes(search.toLowerCase()) || 
    p.billId.toString().includes(search)
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800">Payment Records</h2>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={18} className="mr-2" /> Add Payment
        </Button>
      </div>

      <div className="relative w-full max-w-md">
         <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
         <Input 
           placeholder="Search Payment by Name or Bill ID..." 
           className="pl-10"
           value={search}
           onChange={(e) => setSearch(e.target.value)}
         />
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <Table headers={['Bill ID', 'Consumer', 'Amount', 'Payment Mode', 'Date', 'Status']}>
            {filteredPayments.map((payment) => (
              <TableRow key={payment.id}>
                <TableCell className="font-mono text-gray-600">#{payment.billId}</TableCell>
                <TableCell className="font-medium text-gray-900">{payment.consumerName}</TableCell>
                <TableCell>${payment.amount}</TableCell>
                <TableCell>{payment.mode}</TableCell>
                <TableCell>{payment.date}</TableCell>
                <TableCell>{getStatusBadge(payment.status)}</TableCell>
              </TableRow>
            ))}
          </Table>
        </div>
      </div>

      {/* Add Payment Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Record Payment"
      >
        <form className="space-y-4">
          <Input label="Bill ID" placeholder="Enter Bill ID" />
          <Input label="Amount Received" type="number" placeholder="0.00" />
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Mode</label>
            <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50">
              <option>Cash</option>
              <option>Credit Card</option>
              <option>Bank Transfer</option>
              <option>UPI</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button>Record Payment</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Payments;
