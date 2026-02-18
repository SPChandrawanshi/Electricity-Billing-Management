import React, { useState } from 'react';
import { complaints as initialComplaints } from '../../data/complaints';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { MoreHorizontal, Calendar, User, Plus } from 'lucide-react';

const Complaints = () => {
  const [complaints, setComplaints] = useState(initialComplaints);

  const getComplaintsByStatus = (status) => {
    return complaints.filter(c => c.status === status);
  };

  const handleView = (complaint) => {
    alert(`Viewing Complaint #${complaint.id}\nType: ${complaint.type}\nConsumer: ${complaint.consumerName}`);
  };

  const handleAssign = (complaint) => {
    alert(`Assigning Complaint #${complaint.id} to a technician...`);
  };

  const handleFilterDate = () => {
    alert("Date Filter clicked. Date picker would open here.");
  };

  const handleNewComplaint = () => {
    alert("New Complaint button clicked. Form would open here.");
  };

  const ComplaintCard = ({ complaint }) => (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-3 hover:shadow-md transition-shadow hover:border-primary">
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-semibold px-2 py-1 bg-gray-100 text-gray-600 rounded">
          #{complaint.id}
        </span>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreHorizontal size={16} />
        </button>
      </div>
      <h4 className="font-bold text-gray-800 mb-1">{complaint.type}</h4>
      <div className="flex items-center text-sm text-gray-500 mb-3">
        <User size={14} className="mr-1" />
        {complaint.consumerName}
      </div>
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
        <div className="flex items-center text-xs text-gray-400">
          <Calendar size={12} className="mr-1" />
          {complaint.date || 'Today'}
        </div>
        <div className="flex gap-2">
            <button className="text-xs font-medium text-primary hover:underline" onClick={() => handleView(complaint)}>View</button>
            <button className="text-xs font-medium text-primary hover:underline" onClick={() => handleAssign(complaint)}>Assign</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-auto md:h-[calc(100vh-6rem)] flex flex-col w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 px-1 shrink-0 gap-4 md:gap-0">
        <h2 className="text-2xl font-bold text-gray-800">Complaint Board</h2>
        <div className="flex gap-2 self-end md:self-auto">
            <Button size="sm" variant="outline" onClick={handleFilterDate}><Calendar size={16} className="mr-2"/> Filter Date</Button>
            <Button size="sm" onClick={handleNewComplaint}><Plus size={16} className="mr-2"/> New Complaint</Button>
        </div>
      </div>
      
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-visible md:overflow-hidden min-h-0 bg-transparent md:bg-gray-50/50 p-0 md:p-4 rounded-xl border-none md:border border-gray-200/50">
        {/* Pending Column */}
        <div className="flex flex-col h-[500px] md:h-full bg-gray-100/50 rounded-xl border border-gray-200/50">
          <div className="p-4 border-b border-gray-200/50 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                <h3 className="font-bold text-gray-700">Pending</h3>
            </div>
            <span className="bg-white px-2.5 py-0.5 rounded-full text-xs font-bold text-gray-600 shadow-sm border border-gray-100">
              {getComplaintsByStatus('Pending').length}
            </span>
          </div>
          <div className="p-3 overflow-y-auto flex-1 custom-scrollbar">
            {getComplaintsByStatus('Pending').map(c => <ComplaintCard key={c.id} complaint={c} />)}
          </div>
        </div>

        {/* In Progress Column */}
        <div className="flex flex-col h-[500px] md:h-full bg-blue-50/30 rounded-xl border border-blue-100/50">
          <div className="p-4 border-b border-blue-100/50 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <h3 className="font-bold text-blue-800">In Progress</h3>
            </div>
            <span className="bg-white px-2.5 py-0.5 rounded-full text-xs font-bold text-blue-600 shadow-sm border border-blue-100">
              {getComplaintsByStatus('In Progress').length}
            </span>
          </div>
          <div className="p-3 overflow-y-auto flex-1 custom-scrollbar">
           {getComplaintsByStatus('In Progress').map(c => <ComplaintCard key={c.id} complaint={c} />)}
          </div>
        </div>

        {/* Resolved Column */}
        <div className="flex flex-col h-[500px] md:h-full bg-green-50/30 rounded-xl border border-green-100/50">
           <div className="p-4 border-b border-green-100/50 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <h3 className="font-bold text-green-800">Resolved</h3>
            </div>
            <span className="bg-white px-2.5 py-0.5 rounded-full text-xs font-bold text-green-600 shadow-sm border border-green-100">
              {getComplaintsByStatus('Resolved').length}
            </span>
          </div>
          <div className="p-3 overflow-y-auto flex-1 custom-scrollbar">
           {getComplaintsByStatus('Resolved').map(c => <ComplaintCard key={c.id} complaint={c} />)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Complaints;
