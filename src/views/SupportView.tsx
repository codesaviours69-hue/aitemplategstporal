import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { LifeBuoy, MessageSquare, Send, CheckCircle2, Clock, HelpCircle, ShieldCheck, Mail, ArrowRight, User } from 'lucide-react';
import { TaxDisclaimerBanner } from '../components/common/TaxDisclaimerBanner';

export const SupportView: React.FC = () => {
  const { supportTickets, addSupportTicket, addTicketReply, currentUser, showToast } = useApp();

  const [activeTab, setActiveTab] = useState<'submit' | 'tickets'>('submit');
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(supportTickets[0]?.id || null);

  // Form State
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<'CALCULATOR' | 'INVOICING' | 'TAX_RULE' | 'ACCOUNT' | 'BILLING'>('TAX_RULE');
  const [priority, setPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('MEDIUM');
  const [description, setDescription] = useState('');

  // Reply State
  const [replyText, setReplyText] = useState('');

  const selectedTicket = supportTickets.find((t) => t.id === selectedTicketId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !description || !email) return;

    addSupportTicket({
      userId: currentUser?.id,
      name,
      email,
      subject,
      category,
      priority,
      status: 'OPEN',
      description,
    });

    setSubject('');
    setDescription('');
    setActiveTab('tickets');
    showToast('Support ticket submitted successfully', 'success');
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedTicketId) return;

    addTicketReply(selectedTicketId, replyText, 'USER');
    setReplyText('');
  };

  return (
    <div id="support-helpdesk-view" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
              Tax Support Desk
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            AITemplate.in Help Desk & Customer Support
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Submit questions regarding platform features, tax rules, invoice templates, or account billing.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('submit')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'submit' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Create Ticket
          </button>
          <button
            onClick={() => setActiveTab('tickets')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'tickets' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            My Tickets ({supportTickets.length})
          </button>
        </div>
      </div>

      {activeTab === 'submit' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form (8 Cols) */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jamal Firodatti"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Contact Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@business.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Ticket Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="TAX_RULE">Tax Rule & Calculation Question</option>
                    <option value="INVOICING">Invoice Generation & PDF Styling</option>
                    <option value="CALCULATOR">Calculator Precision & Slabs</option>
                    <option value="ACCOUNT">Account, 2FA & Multi-Tenant Access</option>
                    <option value="BILLING">Subscription & Billing Query</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Priority Level
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="LOW">Low (General Inquiry)</option>
                    <option value="MEDIUM">Medium (Standard Business Support)</option>
                    <option value="HIGH">High (Urgent Invoicing / Tax Blocker)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Subject Line *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Question on Reverse Charge Mechanism for UK Consulting Export"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Detailed Description *
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="Please provide details about your question, country of registration, and invoice requirements..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-xl text-xs sm:text-sm shadow-md shadow-indigo-200 transition-all flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Ticket to Helpdesk</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Info Cards (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center gap-2.5 text-indigo-400">
                <LifeBuoy className="w-5 h-5" />
                <h3 className="font-bold text-sm">Response Time Commitments</h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Our support team and certified tax engineers respond to standard inquiries within 12 business hours.
              </p>
              <div className="space-y-2 pt-2 text-xs">
                <div className="flex justify-between border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">High Priority:</span>
                  <span className="font-bold text-emerald-400">&lt; 2 Hours</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">Medium Priority:</span>
                  <span className="font-bold text-white">&lt; 8 Hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Standard Desk:</span>
                  <span className="font-bold text-slate-300">24/7 Mon-Sat</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 shadow-xs text-xs text-slate-600">
              <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-600" />
                <span>Direct Contact Channels</span>
              </div>
              <p>Email: <strong className="text-slate-900">support@aitemplate.in</strong></p>
              <p>Press & Enterprise: <strong className="text-slate-900">advisory@aitemplate.in</strong></p>
            </div>
          </div>
        </div>
      ) : (
        /* Ticket Management & Chat View */
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Ticket List (4 Cols) */}
          <div className="md:col-span-5 space-y-2">
            {supportTickets.map((t) => {
              const isSelected = t.id === selectedTicketId;
              return (
                <div
                  key={t.id}
                  onClick={() => setSelectedTicketId(t.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-indigo-50/80 border-indigo-600 ring-1 ring-indigo-600 shadow-xs'
                      : 'bg-white hover:bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono font-bold text-indigo-700">{t.ticketNumber}</span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        t.status === 'RESOLVED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : t.status === 'IN_PROGRESS'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                  <div className="font-bold text-slate-900 text-xs sm:text-sm line-clamp-1">{t.subject}</div>
                  <div className="text-[11px] text-slate-500 mt-1 flex justify-between">
                    <span>{t.category}</span>
                    <span>{t.createdAt.split('T')[0]}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Ticket Conversation (7 Cols) */}
          <div className="md:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between min-h-[450px]">
            {selectedTicket ? (
              <div className="space-y-6 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="border-b border-slate-100 pb-4 flex items-start justify-between">
                    <div>
                      <span className="text-xs font-mono text-indigo-600 font-bold">{selectedTicket.ticketNumber}</span>
                      <h3 className="text-base font-bold text-slate-900 mt-0.5">{selectedTicket.subject}</h3>
                      <div className="text-xs text-slate-500 mt-0.5">
                        Opened by {selectedTicket.name} ({selectedTicket.email})
                      </div>
                    </div>
                    <span className="text-xs font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md uppercase">
                      {selectedTicket.priority} Priority
                    </span>
                  </div>

                  {/* Initial Description */}
                  <div className="p-4 bg-slate-50 rounded-xl text-xs text-slate-700 leading-relaxed border border-slate-200/80">
                    <div className="font-bold text-slate-900 mb-1">Issue Description:</div>
                    {selectedTicket.description}
                  </div>

                  {/* Replies Thread */}
                  <div className="space-y-3 pt-2">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Conversation Log</div>
                    {selectedTicket.replies?.map((rep) => (
                      <div
                        key={rep.id}
                        className={`p-3.5 rounded-xl text-xs space-y-1 ${
                          rep.sender === 'USER'
                            ? 'bg-indigo-50 border border-indigo-100 ml-4'
                            : 'bg-slate-100 border border-slate-200 mr-4'
                        }`}
                      >
                        <div className="flex justify-between font-semibold text-slate-900">
                          <span>{rep.senderName}</span>
                          <span className="text-[10px] text-slate-400">
                            {new Date(rep.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-slate-700">{rep.message}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reply Form */}
                <form onSubmit={handleSendReply} className="pt-4 border-t border-slate-100 flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Type a message or update to this ticket..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shrink-0"
                  >
                    Reply
                  </button>
                </form>
              </div>
            ) : (
              <div className="py-20 text-center text-slate-400 text-sm">Select a ticket to view details</div>
            )}
          </div>
        </div>
      )}

      <TaxDisclaimerBanner />
    </div>
  );
};
