import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { Send, AlertTriangle } from 'lucide-react';

const RaiseComplaint = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="w-full text-center py-10">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send size={32} />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Complaint Submitted</h2>
                <p className="text-gray-500 mb-6">Your ticket ID is #CMP-2023-889. We will resolve it within 24 hours.</p>
                <Button onClick={() => setSubmitted(false)}>Submit Another</Button>
            </div>
        );
    }

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <AlertTriangle className="mr-3 text-red-500" />
        Raise a Complaint
      </h2>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Issue Type</label>
                <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary">
                    <option>Billing Irregularity</option>
                    <option>Power Failure</option>
                    <option>Meter Fault</option>
                    <option>Voltage Fluctuation</option>
                    <option>Other</option>
                </select>
            </div>

            <Input label="Subject" placeholder="Brief summary of the issue" required />
            
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea 
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary h-32 resize-none"
                    placeholder="Describe your issue in detail..."
                    required
                ></textarea>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100 text-sm text-yellow-800">
                Note: Emergency power failures should be reported to the hotline: 1800-POWER-HELP
            </div>

            <Button type="submit" className="w-full">
                Submit Complaint
            </Button>
        </form>
      </Card>
    </div>
  );
};

export default RaiseComplaint;
