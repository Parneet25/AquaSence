'use client';

import React, { useState } from 'react';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { useApp } from '@/context/AppContext';
import { 
  Users, 
  UserPlus, 
  Phone, 
  Mail, 
  Trash2, 
  Send, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';

export default function ContactsPage() {
  const { contacts, addEmergencyContact, removeEmergencyContact, sendTestAlert } = useApp();

  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [relationship, setRelationship] = useState('');
  const [priority, setPriority] = useState(1);
  const [testSentMessage, setTestSentMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    addEmergencyContact({
      contact_name: name,
      phone_number: phone,
      email: email || 'contact@example.com',
      relationship: relationship || 'Family',
      priority_order: Number(priority),
      is_verified: true,
    });

    setName('');
    setPhone('');
    setEmail('');
    setRelationship('');
    setIsAdding(false);
  };

  const handleTestNotification = (contactId: string, contactName: string) => {
    sendTestAlert(contactId);
    setTestSentMessage(`Diagnostic test SMS successfully sent to ${contactName}.`);
    setTimeout(() => setTestSentMessage(null), 4000);
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-800">
      <DashboardSidebar />

      <main className="flex-1 p-6 sm:p-8 max-w-5xl overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-ocean-900 tracking-tight">
              Emergency Contacts
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Designated responders who receive automated SMS alerts and vital coordinates when distress is detected.
            </p>
          </div>

          <button
            onClick={() => setIsAdding(!isAdding)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-aquatic to-cyan-500 hover:from-aquatic-hover hover:to-cyan-400 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 self-start sm:self-auto"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Emergency Contact</span>
          </button>
        </div>

        {testSentMessage && (
          <div className="p-4 mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{testSentMessage}</span>
          </div>
        )}

        {/* Modal / Inline Add Contact Form */}
        {isAdding && (
          <form onSubmit={handleSubmit} className="mb-8 p-6 bg-white rounded-3xl border border-cyan-300 shadow-lg space-y-4">
            <h3 className="text-base font-bold text-ocean-900">Add New Responders / Emergency Contact</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-aquatic"
                  placeholder="e.g. Coach David Miller"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Relationship</label>
                <input
                  type="text"
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-aquatic"
                  placeholder="Swim Coach / Spouse / Lifeguard"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number (SMS Enabled)</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-aquatic"
                  placeholder="+1 (555) 019-2834"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-aquatic"
                  placeholder="contact@swimclub.org"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-aquatic hover:bg-aquatic-hover text-white text-xs font-bold shadow-md"
              >
                Save Emergency Contact
              </button>
            </div>
          </form>
        )}

        {/* Contacts List */}
        <div className="space-y-4">
          {contacts.map((contact) => (
            <div key={contact.id} className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-aquatic/10 text-aquatic flex items-center justify-center font-bold text-sm">
                  P{contact.priority_order}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-black text-ocean-900">{contact.contact_name}</h3>
                    <span className="text-xs text-slate-500 font-medium">({contact.relationship})</span>
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-slate-500 mt-1">
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      {contact.phone_number}
                    </span>
                    <span className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      {contact.email}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  onClick={() => handleTestNotification(contact.id, contact.contact_name)}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 flex items-center gap-1.5 transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-aquatic" />
                  <span>Send Test Alert</span>
                </button>
                <button
                  onClick={() => removeEmergencyContact(contact.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  aria-label="Remove Contact"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Important Emergency Transmission Disclaimer */}
        <div className="mt-8 p-4 rounded-2xl bg-cyan-50 border border-cyan-200/80 text-xs text-cyan-900 leading-relaxed">
          <p className="font-bold mb-1">Standard Emergency Dispatch Template:</p>
          <p className="italic font-mono text-[11px] bg-white p-3 rounded-xl border border-cyan-200">
            &quot;AquaSence Emergency Alert: A potentially dangerous condition has been detected for [Swimmer Name] during a swimming session. Reason: Severe Tachycardia (188 BPM) at 2.4m depth. Please contact the swimmer and initiate appropriate emergency assistance immediately.&quot;
          </p>
        </div>
      </main>
    </div>
  );
}
