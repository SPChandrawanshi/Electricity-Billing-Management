import React from 'react';
import { bills } from '../../data/bills';
import Table, { TableRow, TableCell } from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import { Download, Eye } from 'lucide-react';

const MyBills = () => {
  // Filter bills for logged in user (mocked as Consumer ID 1)
  const myBills = bills.filter(b => b.consumerId === 1 || b.consumerId === 5); // Mocking multiple bills for demo

  const handleView = (billId) => {
    alert(`Viewing details for Bill #${billId}`);
  };

  const handleDownload = (billId) => {
    alert(`Downloading Invoice for Bill #${billId}...`);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">My Bill History</h2>
      
      <Table headers={['Bill Month', 'Units Consumed', 'Total Amount', 'Due Date', 'Status', 'Actions']}>
        {myBills.map((bill) => (
          <TableRow key={bill.id}>
            <TableCell>
               <span className="font-medium">Nov 2023</span>
               <p className="text-xs text-gray-500">Bill #{bill.id}</p>
            </TableCell>
            <TableCell>{bill.units} kWh</TableCell>
            <TableCell className="font-bold">${bill.amount}</TableCell>
            <TableCell>{bill.dueDate}</TableCell>
            <TableCell>
              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${bill.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {bill.status}
              </span>
            </TableCell>
            <TableCell>
              <div className="flex gap-2">
                <Button key="btn-view" size="sm" variant="outline" onClick={() => handleView(bill.id)}><Eye size={14} /></Button>
                <Button key="btn-download" size="sm" variant="outline" onClick={() => handleDownload(bill.id)}><Download size={14} /></Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
        {myBills.length === 0 && (
            // Mock data if empty
             <TableRow>
                <TableCell>
                   <span className="font-medium">Oct 2023</span>
                   <p className="text-xs text-gray-500">BILL-009</p>
                </TableCell>
                <TableCell>250 kWh</TableCell>
                <TableCell className="font-bold">$150.00</TableCell>
                <TableCell>15 Oct 2023</TableCell>
                <TableCell>
                  <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">Paid</span>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => handleView('BILL-009')}><Eye size={14} /></Button>
                    <Button size="sm" variant="outline" onClick={() => handleDownload('BILL-009')}><Download size={14} /></Button>
                  </div>
                </TableCell>
             </TableRow>
        )}
      </Table>
    </div>
  );
};

export default MyBills;
