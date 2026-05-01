'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface SavedAnalysis {
  id: number;
  result: any;
  date: string;
}

export default function RemindersPage() {
  const router = useRouter();
  const [savedAnalyses, setSavedAnalyses] = useState<SavedAnalysis[]>([]);
  const [selectedPolicy, setSelectedPolicy] = useState('');
  const [reminderDate, setReminderDate] = useState('');
  const [reminderTime, setReminderTime] = useState('');
  const [reason, setReason] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn');
    if (!loggedIn) {
      router.push('/login');
    }
    const analyses = JSON.parse(localStorage.getItem('savedAnalyses') || '[]');
    setSavedAnalyses(analyses);
  }, [router]);

  const handleSave = () => {
    const reminders = JSON.parse(localStorage.getItem('reminders') || '[]');
    reminders.push({
      id: Date.now(),
      policyId: selectedPolicy,
      date: reminderDate,
      time: reminderTime,
      reason,
      email,
    });
    localStorage.setItem('reminders', JSON.stringify(reminders));
    alert('Reminder saved!');
    // Reset form
    setSelectedPolicy('');
    setReminderDate('');
    setReminderTime('');
    setReason('');
    setEmail('');
  };

  const selectedAnalysis = savedAnalyses.find(a => a.id.toString() === selectedPolicy);

  useEffect(() => {
    if (selectedAnalysis && selectedAnalysis.result.expiry_date) {
      setReminderDate(selectedAnalysis.result.expiry_date);
    }
  }, [selectedAnalysis]);

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-6">Set Reminder</h1>
      <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Select Policy</label>
          <select
            value={selectedPolicy}
            onChange={(e) => setSelectedPolicy(e.target.value)}
            className="w-full p-2 border rounded"
            required
          >
            <option value="">Choose a policy</option>
            {savedAnalyses.map((analysis) => (
              <option key={analysis.id} value={analysis.id}>
                {analysis.result.policy_name || 'Policy'} - {new Date(analysis.date).toLocaleDateString()}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Reminder Date</label>
          <input
            type="date"
            value={reminderDate}
            onChange={(e) => setReminderDate(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Reminder Time</label>
          <input
            type="time"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Reason for Reminder</label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Save Reminder
        </button>
      </form>
    </div>
  );
}