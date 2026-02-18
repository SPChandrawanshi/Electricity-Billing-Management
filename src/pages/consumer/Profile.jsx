import React from 'react';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { User, Mail, Phone, MapPin } from 'lucide-react';

const Profile = () => {
  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">My Profile</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <Card className="md:col-span-1 text-center">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
               <User size={40} />
            </div>
            <h3 className="font-bold text-gray-800">John Doe</h3>
            <p className="text-sm text-gray-500">Consumer ID: 1001</p>
            <div className="mt-4">
               <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-semibold">Active</span>
            </div>
         </Card>

         <Card className="md:col-span-2">
            <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Personal Details</h3>
            <form className="space-y-4">
               <div className="relative">
                  <User className="absolute left-3 top-9 text-gray-400 z-10" size={18} />
                  <Input defaultValue="John Doe" className="pl-10" label="Full Name" />
               </div>
               <div className="relative">
                  <Mail className="absolute left-3 top-9 text-gray-400 z-10" size={18} />
                  <Input defaultValue="john.doe@example.com" className="pl-10" label="Email Address" />
               </div>
               <div className="relative">
                  <Phone className="absolute left-3 top-9 text-gray-400 z-10" size={18} />
                  <Input defaultValue="+1 234 567 890" className="pl-10" label="Phone Number" />
               </div>
               <div className="relative">
                  <MapPin className="absolute left-3 top-9 text-gray-400 z-10" size={18} />
                  <Input defaultValue="123 Main St, Springfield" className="pl-10" label="Address" />
               </div>
               
               <div className="pt-4 flex justify-end">
                  <Button>Save Changes</Button>
               </div>
            </form>
         </Card>
      </div>
    </div>
  );
};

export default Profile;
