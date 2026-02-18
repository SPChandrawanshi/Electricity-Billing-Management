import React, { useState } from 'react';
import { consumers as initialConsumers } from '../../data/consumers';
import Table, { TableRow, TableCell } from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import { Search, Filter, Plus, Eye, Edit, Trash2 } from 'lucide-react';

const Consumers = () => {
  const [consumers, setConsumers] = useState(initialConsumers);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedConsumer, setSelectedConsumer] = useState(null);

  const filteredConsumers = consumers.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.meterNumber.includes(search);
    const matchesFilter = filter === 'All' || c.status === filter;
    return matchesSearch && matchesFilter;
  });

  const handleEdit = (consumer) => {
    setSelectedConsumer(consumer);
    setIsModalOpen(true);
  };

  const handleView = (consumer) => {
    alert(`Viewing details for: ${consumer.name}\nID: ${consumer.id}\nMeter: ${consumer.meterNumber}`);
    // In a real app, this would open a detailed view modal or navigate to a details page
  };

  const handleSave = (e) => {
    e.preventDefault();
    // Logic to save/update consumer would go here
    setIsModalOpen(false);
    setSelectedConsumer(null);
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800">Consumers</h2>
        
        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <Input 
              placeholder="Search..." 
              className="pl-10 w-full md:w-64" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="relative">
             <Filter className="absolute left-3 top-2.5 text-gray-400" size={18} />
             <select 
               className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none bg-white w-full md:w-40"
               value={filter}
               onChange={(e) => setFilter(e.target.value)}
             >
               <option value="All">All Status</option>
               <option value="Active">Active</option>
               <option value="Inactive">Inactive</option>
             </select>
          </div>

          <Button onClick={() => { setSelectedConsumer(null); setIsModalOpen(true); }}>
            <Plus size={18} className="mr-2" /> Add Consumer
          </Button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <Table headers={['ID', 'Name', 'Meter Number', 'Connection Type', 'Status', 'Actions']}>
            {filteredConsumers.map((consumer) => (
              <TableRow key={consumer.id}>
                <TableCell>#{consumer.id}</TableCell>
                <TableCell className="font-medium text-gray-800">{consumer.name}</TableCell>
                <TableCell>{consumer.meterNumber}</TableCell>
                <TableCell>{consumer.type}</TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${consumer.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {consumer.status}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <button className="p-1 text-blue-600 hover:bg-blue-50 rounded" onClick={() => handleView(consumer)}><Eye size={18} /></button>
                    <button className="p-1 text-gray-600 hover:bg-gray-100 rounded" onClick={() => handleEdit(consumer)}><Edit size={18} /></button>
                    <button className="p-1 text-red-600 hover:bg-red-50 rounded" onClick={() => handleDelete(consumer.id)}><Trash2 size={18} /></button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </Table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedConsumer ? "Edit Consumer" : "Add Consumer"}
      >
        <form className="space-y-4" onSubmit={handleSave}>
          <Input label="Name" placeholder="Enter Full Name" defaultValue={selectedConsumer?.name} />
          <Input label="Address" placeholder="Enter Address" defaultValue={selectedConsumer ? "123 Mock Address" : ""} />
          <Input label="Meter Number" placeholder="Enter Meter Number" defaultValue={selectedConsumer?.meterNumber} />
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Connection Type</label>
            <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50" defaultValue={selectedConsumer?.type}>
              <option>Residential</option>
              <option>Commercial</option>
              <option>Industrial</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50" defaultValue={selectedConsumer?.status}>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <Button variant="ghost" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save Consumer</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Consumers;
