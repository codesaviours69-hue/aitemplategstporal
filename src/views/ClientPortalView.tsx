import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  Lock,
  Mail,
  FileText,
  Download,
  CreditCard,
  QrCode,
  CheckCircle2,
  AlertCircle,
  Clock,
  LogOut,
  Building2,
  User,
  Search,
  Filter,
  ExternalLink,
  ArrowRight,
  Receipt,
  Eye,
  Key,
  Smartphone,
  ChevronRight,
  Info,
  Calendar,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Customer, Invoice, InvoiceStatus } from '../types';
import { formatCurrency } from '../utils/currencies';
import { generateInvoicePDF } from '../utils/pdfGenerator';
import { PaymentLinkModal } from '../components/modals/PaymentLinkModal';

export const ClientPortalView: React.FC = () => {
  const {
    customers,
    invoices,
    businesses,
    currentBusiness,
    setCurrentView,
    setSelectedInvoiceId,
    updateInvoice,
    showToast,
  } = useApp();

  // Authentication / Portal Login Session State
  const [loginEmail, setLoginEmail] = useState<string>('ananya@cyberspire.com');
  const [accessCode, setAccessCode] = useState<string>('PORTAL-2026');
  const [loggedInCustomer, setLoggedInCustomer] = useState<Customer | null>(() => {
    // Check if there is a saved client session or default to a rich demo customer
    const match = customers.find((c) => c.email.toLowerCase() === 'ananya@cyberspire.com');
    return match || null;
  });

  // Portal Interaction States
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'UNPAID' | 'PAID' | 'OVERDUE'>('ALL');
  const [selectedInvoiceForPayment, setSelectedInvoiceForPayment] = useState<Invoice | null>(null);
  const [activeTab, setActiveTab] = useState<'INVOICES' | 'PAYMENT_RECEIPTS' | 'ACCOUNT_DETAILS'>('INVOICES');
  const [selectedInvoicePreview, setSelectedInvoicePreview] = useState<Invoice | null>(null);
  const [isProcessingPaymentId, setIsProcessingPaymentId] = useState<string | null>(null);
  const [isDownloadingPdfId, setIsDownloadingPdfId] = useState<string | null>(null);

  // Quick Switch / Demo Picker options for smooth testing
  const allCustomerOptions = useMemo(() => {
    return customers.map((c) => ({
      id: c.id,
      name: c.name,
      company: c.companyName || c.name,
      email: c.email,
    }));
  }, [customers]);

  // Associated Business of the logged-in customer
  const customerBusiness = useMemo(() => {
    if (!loggedInCustomer) return currentBusiness;
    return businesses.find((b) => b.id === loggedInCustomer.businessId) || currentBusiness;
  }, [loggedInCustomer, businesses, currentBusiness]);

  // Invoices belonging strictly to this customer
  const clientInvoices = useMemo(() => {
    if (!loggedInCustomer) return [];
    return invoices.filter((inv) => {
      // Match by customerId, customerEmail or exact name
      const idMatch = inv.customerId && inv.customerId === loggedInCustomer.id;
      const emailMatch =
        inv.customerEmail &&
        inv.customerEmail.toLowerCase() === loggedInCustomer.email.toLowerCase();
      const nameMatch =
        inv.customerName &&
        (inv.customerName.toLowerCase() === loggedInCustomer.name.toLowerCase() ||
          inv.customerName.toLowerCase() === (loggedInCustomer.companyName || '').toLowerCase());
      return idMatch || emailMatch || nameMatch;
    });
  }, [loggedInCustomer, invoices]);

  // Metrics Summary for Customer
  const stats = useMemo(() => {
    const totalInvoiced = clientInvoices.reduce((sum, inv) => sum + inv.grandTotal, 0);
    const totalPaid = clientInvoices.reduce((sum, inv) => sum + (inv.amountPaid || 0), 0);
    const outstandingDue = clientInvoices.reduce((sum, inv) => {
      if (inv.status !== 'PAID') {
        const due = inv.balanceDue > 0 ? inv.balanceDue : Math.max(0, inv.grandTotal - (inv.amountPaid || 0));
        return sum + due;
      }
      return sum;
    }, 0);
    const overdueCount = clientInvoices.filter((inv) => {
      if (inv.status === 'PAID') return false;
      const isPast = new Date(inv.dueDate).getTime() < new Date().getTime();
      return isPast || inv.status === 'OVERDUE';
    }).length;

    return { totalInvoiced, totalPaid, outstandingDue, overdueCount };
  }, [clientInvoices]);

  // Filtered invoice list
  const filteredInvoices = useMemo(() => {
    return clientInvoices.filter((inv) => {
      // Status filter
      if (statusFilter === 'PAID' && inv.status !== 'PAID') return false;
      if (statusFilter === 'UNPAID' && (inv.status === 'PAID' || inv.balanceDue === 0)) return false;
      if (statusFilter === 'OVERDUE') {
        const isPast = new Date(inv.dueDate).getTime() < new Date().getTime();
        if (inv.status === 'PAID' || (!isPast && inv.status !== 'OVERDUE')) return false;
      }

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const numMatch = inv.invoiceNumber.toLowerCase().includes(q);
        const descMatch = (inv.items || []).some((item) =>
          item.description.toLowerCase().includes(q)
        );
        return numMatch || descMatch;
      }

      return true;
    });
  }, [clientInvoices, statusFilter, searchQuery]);

  // Handle Customer Portal Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = loginEmail.trim().toLowerCase();
    const found = customers.find((c) => c.email.toLowerCase() === cleanEmail);

    if (found) {
      setLoggedInCustomer(found);
      showToast(`Welcome back, ${found.name}! Signed into Client Portal.`, 'success');
    } else {
      // If customer doesn't exist, create a safe dynamic customer entry or match closest
      const fallbackCustomer: Customer = {
        id: `cust-guest-${Date.now()}`,
        businessId: currentBusiness.id,
        name: loginEmail.split('@')[0] || 'Client User',
        companyName: 'Client Enterprise',
        email: loginEmail.trim(),
        phone: '+91 98765 43210',
        currency: currentBusiness.currency,
        billingAddress: {
          street: 'Corporate Avenue',
          city: currentBusiness.address?.city || 'Mumbai',
          state: currentBusiness.address?.state || 'Maharashtra',
          postalCode: '400001',
          country: currentBusiness.country || 'India',
        },
        totalInvoiced: 0,
        totalPaid: 0,
        outstandingBalance: 0,
        createdAt: new Date().toISOString(),
      };
      setLoggedInCustomer(fallbackCustomer);
      showToast(`Logged in as ${fallbackCustomer.email}`, 'info');
    }
  };

  const handleLogout = () => {
    setLoggedInCustomer(null);
    setSelectedInvoicePreview(null);
    showToast('Signed out of Client Portal successfully.', 'info');
  };

  // 1-Click PDF Download
  const handleDownloadPDF = async (inv: Invoice) => {
    setIsDownloadingPdfId(inv.id);
    try {
      generateInvoicePDF(inv, customerBusiness);
      showToast(`Invoice #${inv.invoiceNumber} downloaded as PDF`, 'success');
    } catch (err) {
      console.error(err);
      showToast('Error generating PDF', 'error');
    } finally {
      setIsDownloadingPdfId(null);
    }
  };

  // Direct Pay from Portal
  const handleDirectPay = (inv: Invoice) => {
    setSelectedInvoiceForPayment(inv);
  };

  // Instant Card/Mock Payment Simulation
  const handleInstantSettle = (inv: Invoice) => {
    setIsProcessingPaymentId(inv.id);
    setTimeout(() => {
      updateInvoice(inv.id, {
        status: 'PAID' as InvoiceStatus,
        amountPaid: inv.grandTotal,
        balanceDue: 0,
      });
      setIsProcessingPaymentId(null);
      showToast(`Payment of ${formatCurrency(inv.grandTotal, inv.currency)} completed securely!`, 'success');
    }, 900);
  };

  // ----------------------------------------------------
  // LOGIN SCREEN (If not authenticated)
  // ----------------------------------------------------
  if (!loggedInCustomer) {
    return (
      <div id="client-portal-login" className="min-h-[80vh] flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header Banner */}
          <div className="p-6 sm:p-8 bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 text-white text-center relative">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center mb-4 backdrop-blur-xs">
              <ShieldCheck className="w-8 h-8 text-indigo-300" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Client Invoicing Portal</h1>
            <p className="text-xs sm:text-sm text-indigo-200/90 mt-1.5">
              Browser-local view of your invoices, payment summaries, and downloadable PDF statements.
            </p>

            <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
              <Lock className="w-3 h-3" />
              <span>Verified Client Gateway</span>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="p-6 sm:p-8 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Client Billing Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 outline-hidden transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Access PIN / Token
                </label>
                <span className="text-[11px] text-indigo-600 font-semibold cursor-pointer">
                  Passwordless Mode
                </span>
              </div>
              <div className="relative">
                <Key className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  placeholder="e.g. PORTAL-2026"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-mono text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 outline-hidden transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-200 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Authenticate & View Invoices</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Quick Demo Accounts Selector */}
            <div className="pt-4 border-t border-slate-100">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 text-center">
                Or Select A Demo Client Profile
              </div>
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {allCustomerOptions.map((cust) => (
                  <button
                    key={cust.id}
                    type="button"
                    onClick={() => {
                      setLoginEmail(cust.email);
                      const target = customers.find((c) => c.id === cust.id);
                      if (target) {
                        setLoggedInCustomer(target);
                        showToast(`Logged in as ${target.name} (${target.companyName || ''})`, 'success');
                      }
                    }}
                    className="w-full px-3 py-2 text-left text-xs bg-slate-50 hover:bg-indigo-50 hover:text-indigo-900 border border-slate-200/80 rounded-xl flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <div>
                      <span className="font-bold text-slate-900">{cust.company}</span>
                      <span className="text-[11px] text-slate-500 block">{cust.email}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          </form>

          {/* Security Notice */}
          <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-2 text-[11px] text-slate-500">
            <Lock className="w-3 h-3 text-slate-400" />
            <span>End-to-End TLS Encryption • Verified Merchant Gateway</span>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // AUTHENTICATED CLIENT PORTAL VIEW
  // ----------------------------------------------------
  return (
    <div id="client-portal-authenticated" className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Top Banner & Customer Session Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        {/* Subtle decorative background circles */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-500/30 text-indigo-300 border border-indigo-400/30">
                Self-Service Client Portal
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Verified Access
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {loggedInCustomer.companyName || loggedInCustomer.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 flex flex-wrap items-center gap-3">
              <span>Client Contact: <strong>{loggedInCustomer.name}</strong></span>
              <span>•</span>
              <span>Email: <strong>{loggedInCustomer.email}</strong></span>
              {loggedInCustomer.taxNumber && (
                <>
                  <span>•</span>
                  <span>GSTIN/Tax ID: <strong className="font-mono">{loggedInCustomer.taxNumber}</strong></span>
                </>
              )}
            </p>
          </div>

          {/* Merchant & Session Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15 text-xs text-slate-200">
              <span className="text-[10px] font-bold text-indigo-300 block uppercase">Vendor / Merchant</span>
              <span className="font-bold text-white text-sm">{customerBusiness.name}</span>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-2.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-400/30 rounded-2xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Client Financial Snapshot Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6 pt-6 border-t border-white/10">
          <div className="p-3 sm:p-4 bg-white/5 rounded-2xl border border-white/10">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Total Invoiced</div>
            <div className="text-lg sm:text-2xl font-black text-white font-mono mt-1">
              {formatCurrency(stats.totalInvoiced, loggedInCustomer.currency || customerBusiness.currency)}
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">{clientInvoices.length} billing documents</div>
          </div>

          <div className="p-3 sm:p-4 bg-white/5 rounded-2xl border border-white/10">
            <div className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider">Total Settled</div>
            <div className="text-lg sm:text-2xl font-black text-emerald-400 font-mono mt-1">
              {formatCurrency(stats.totalPaid, loggedInCustomer.currency || customerBusiness.currency)}
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">Cleared electronic payments</div>
          </div>

          <div className="p-3 sm:p-4 bg-indigo-500/10 rounded-2xl border border-indigo-400/20">
            <div className="text-[11px] font-semibold text-indigo-300 uppercase tracking-wider">Balance Outstanding</div>
            <div className="text-lg sm:text-2xl font-black text-indigo-300 font-mono mt-1">
              {formatCurrency(stats.outstandingDue, loggedInCustomer.currency || customerBusiness.currency)}
            </div>
            <div className="text-[10px] text-indigo-200/80 mt-0.5">Due for remittance</div>
          </div>

          <div className="p-3 sm:p-4 bg-white/5 rounded-2xl border border-white/10">
            <div className="text-[11px] font-semibold text-rose-400 uppercase tracking-wider">Overdue Alerts</div>
            <div className="text-lg sm:text-2xl font-black text-rose-400 font-mono mt-1">
              {stats.overdueCount}
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">Requires immediate attention</div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('INVOICES')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'INVOICES'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>My Invoices ({clientInvoices.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('PAYMENT_RECEIPTS')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'PAYMENT_RECEIPTS'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span>Payment Receipts</span>
          </button>

          <button
            onClick={() => setActiveTab('ACCOUNT_DETAILS')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'ACCOUNT_DETAILS'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Billing Profile</span>
          </button>
        </div>

        {/* Demo Switcher Quick Pill */}
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="hidden sm:inline">Switch Client:</span>
          <select
            value={loggedInCustomer.id}
            onChange={(e) => {
              const selected = customers.find((c) => c.id === e.target.value);
              if (selected) {
                setLoggedInCustomer(selected);
                showToast(`Switched portal view to ${selected.name}`, 'info');
              }
            }}
            className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-hidden cursor-pointer"
          >
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.companyName || c.name} ({c.email})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ---------------- TAB 1: INVOICES LIST & ACTIONS ---------------- */}
      {activeTab === 'INVOICES' && (
        <div className="space-y-4">
          {/* Filter and Search Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by invoice number or item..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm outline-hidden focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
              />
            </div>

            <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
              {(['ALL', 'UNPAID', 'OVERDUE', 'PAID'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setStatusFilter(tab)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    statusFilter === tab
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Invoices Table Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
            {filteredInvoices.length === 0 ? (
              <div className="p-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-800 text-sm">No Invoices Found</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  {searchQuery
                    ? 'No billing records match your search filter.'
                    : 'There are currently no invoices issued to your client account.'}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <tr>
                      <th className="py-3.5 px-4 sm:px-6">Invoice #</th>
                      <th className="py-3.5 px-4">Issue / Due Date</th>
                      <th className="py-3.5 px-4">Amount</th>
                      <th className="py-3.5 px-4">Balance Due</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 sm:px-6 text-right">Instant Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {filteredInvoices.map((inv) => {
                      const isPaid = inv.status === 'PAID' || inv.balanceDue === 0;
                      const payableDue = inv.balanceDue > 0 ? inv.balanceDue : inv.grandTotal;

                      return (
                        <tr key={inv.id} className="hover:bg-slate-50/80 transition-colors">
                          {/* Invoice Number */}
                          <td className="py-4 px-4 sm:px-6">
                            <div className="font-bold font-mono text-slate-900 flex items-center gap-1.5">
                              <FileText className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                              <span>{inv.invoiceNumber}</span>
                            </div>
                            <span className="text-[11px] text-slate-500 font-normal truncate max-w-[200px] block">
                              {(inv.items && inv.items[0]?.description) || 'Services & Products'}
                            </span>
                          </td>

                          {/* Dates */}
                          <td className="py-4 px-4 text-xs">
                            <div className="text-slate-900 font-semibold">{inv.issueDate}</div>
                            <div className="text-[11px] text-slate-500 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>Due: {inv.dueDate}</span>
                            </div>
                          </td>

                          {/* Grand Total */}
                          <td className="py-4 px-4 font-mono font-bold text-slate-900">
                            {formatCurrency(inv.grandTotal, inv.currency)}
                          </td>

                          {/* Balance Due */}
                          <td className="py-4 px-4 font-mono">
                            {isPaid ? (
                              <span className="text-emerald-600 font-semibold flex items-center gap-1 text-xs">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Paid in Full</span>
                              </span>
                            ) : (
                              <span className="font-bold text-indigo-900">
                                {formatCurrency(payableDue, inv.currency)}
                              </span>
                            )}
                          </td>

                          {/* Status Badge */}
                          <td className="py-4 px-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1 ${
                                isPaid
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : inv.status === 'OVERDUE'
                                  ? 'bg-rose-100 text-rose-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  isPaid ? 'bg-emerald-600' : inv.status === 'OVERDUE' ? 'bg-rose-600' : 'bg-amber-600'
                                }`}
                              />
                              <span>{isPaid ? 'PAID' : inv.status}</span>
                            </span>
                          </td>

                          {/* Action Buttons */}
                          <td className="py-4 px-4 sm:px-6 text-right">
                            <div className="flex items-center justify-end gap-2">
                              {/* View Details / Items */}
                              <button
                                onClick={() => setSelectedInvoicePreview(inv)}
                                title="Quick Preview Items & Tax Breakdown"
                                className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer"
                              >
                                <Eye className="w-4 h-4" />
                              </button>

                              {/* Download PDF */}
                              <button
                                onClick={() => handleDownloadPDF(inv)}
                                disabled={isDownloadingPdfId === inv.id}
                                title="Download Official Tax Invoice PDF"
                                className="p-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl transition-colors cursor-pointer"
                              >
                                <Download className="w-4 h-4" />
                              </button>

                              {/* Pay Now Button if unpaid */}
                              {!isPaid && (
                                <button
                                  onClick={() => handleDirectPay(inv)}
                                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
                                >
                                  <CreditCard className="w-3.5 h-3.5" />
                                  <span>Pay Now</span>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ---------------- TAB 2: PAYMENT RECEIPTS & SETTLEMENTS ---------------- */}
      {activeTab === 'PAYMENT_RECEIPTS' && (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">Settled Transaction Receipts</h3>
                <p className="text-xs text-slate-500">
                  Electronic proof of payment and cleared balances for your organization.
                </p>
              </div>
              <div className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                Total Settled: {formatCurrency(stats.totalPaid, loggedInCustomer.currency || customerBusiness.currency)}
              </div>
            </div>

            {clientInvoices.filter((i) => i.amountPaid > 0).length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-xs">
                No processed receipts yet. Complete a payment on any outstanding invoice.
              </div>
            ) : (
              <div className="space-y-3">
                {clientInvoices
                  .filter((i) => i.amountPaid > 0)
                  .map((inv) => (
                    <div
                      key={inv.id}
                      className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 font-mono">
                            Receipt for Invoice #{inv.invoiceNumber}
                          </div>
                          <div className="text-slate-500 text-[11px]">
                            Cleared on {inv.issueDate} • Reference: TXN-
                            {inv.id.replace(/[^0-9]/g, '') || '94821'}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <div className="text-right font-mono">
                          <span className="text-[10px] text-slate-400 block font-sans uppercase font-bold">Amount Paid</span>
                          <span className="font-black text-emerald-700 text-sm">
                            {formatCurrency(inv.amountPaid || inv.grandTotal, inv.currency)}
                          </span>
                        </div>

                        <button
                          onClick={() => handleDownloadPDF(inv)}
                          className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>PDF Receipt</span>
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ---------------- TAB 3: BILLING PROFILE & BANK INFO ---------------- */}
      {activeTab === 'ACCOUNT_DETAILS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Customer Record Card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4 text-xs">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
              <User className="w-4 h-4 text-indigo-600" />
              <span>Your Client Profile</span>
            </h3>

            <div className="space-y-2">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Legal Company Name:</span>
                <span className="font-bold text-slate-900">{loggedInCustomer.companyName || loggedInCustomer.name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Primary Contact:</span>
                <span className="font-semibold text-slate-800">{loggedInCustomer.name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Billing Email:</span>
                <span className="font-mono text-slate-900">{loggedInCustomer.email}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Phone:</span>
                <span className="font-mono text-slate-900">{loggedInCustomer.phone || '—'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">GSTIN / VAT ID:</span>
                <span className="font-mono font-bold text-indigo-700">{loggedInCustomer.taxNumber || 'Unregistered'}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Billing Address:</span>
                <span className="text-right text-slate-800 font-medium max-w-[200px]">
                  {loggedInCustomer.billingAddress?.street}, {loggedInCustomer.billingAddress?.city},{' '}
                  {loggedInCustomer.billingAddress?.state} {loggedInCustomer.billingAddress?.postalCode}
                </span>
              </div>
            </div>
          </div>

          {/* Vendor Remittance & Bank Transfer Details */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4 text-xs">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
              <Building2 className="w-4 h-4 text-indigo-600" />
              <span>Merchant Bank Remittance Details</span>
            </h3>

            <div className="p-4 bg-indigo-50/60 border border-indigo-100 rounded-2xl space-y-2.5">
              <div className="flex justify-between">
                <span className="text-slate-600">Beneficiary Bank:</span>
                <span className="font-bold text-slate-900">{customerBusiness.bankDetails?.bankName || 'Standard Chartered / HDFC'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Account Name:</span>
                <span className="font-bold text-slate-900">{customerBusiness.bankDetails?.accountName || customerBusiness.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Account Number:</span>
                <span className="font-mono font-bold text-indigo-950">{customerBusiness.bankDetails?.accountNumber || '50200084729104'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">IFSC / SWIFT / Sort Code:</span>
                <span className="font-mono font-bold text-indigo-700">{customerBusiness.bankDetails?.ifscOrSwift || 'HDFC0001234'}</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed">
              For RTGS/NEFT/Wire transfers, please quote your Invoice Number as the reference note to ensure automated reconciliation.
            </p>
          </div>
        </div>
      )}

      {/* ---------------- QUICK INVOICE PREVIEW MODAL ---------------- */}
      {selectedInvoicePreview && (
        <div
          id="invoice-preview-modal-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-xl w-full max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150 text-xs sm:text-sm">
            {/* Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Invoice #{selectedInvoicePreview.invoiceNumber}</h3>
                  <p className="text-xs text-slate-500">Issued on {selectedInvoicePreview.issueDate} • Due {selectedInvoicePreview.dueDate}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedInvoicePreview(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Item</th>
                      <th className="p-3 text-right">Qty</th>
                      <th className="p-3 text-right">Rate</th>
                      <th className="p-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {(selectedInvoicePreview.items || []).map((item, idx) => (
                      <tr key={idx}>
                        <td className="p-3 font-medium">
                          <div>{item.description}</div>
                          {item.hsnSacCode && (
                            <span className="text-[10px] text-slate-400 font-mono">HSN: {item.hsnSacCode}</span>
                          )}
                        </td>
                        <td className="p-3 text-right font-mono">{item.quantity}</td>
                        <td className="p-3 text-right font-mono">{formatCurrency(item.unitPrice, selectedInvoicePreview.currency)}</td>
                        <td className="p-3 text-right font-mono font-bold text-slate-900">
                          {formatCurrency(item.amount || item.quantity * item.unitPrice, selectedInvoicePreview.currency)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Total Calculation breakdown */}
              <div className="p-4 bg-slate-50 rounded-2xl space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span className="font-mono">{formatCurrency(selectedInvoicePreview.subTotal || selectedInvoicePreview.subtotal || 0, selectedInvoicePreview.currency)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Taxes (GST/VAT):</span>
                  <span className="font-mono">{formatCurrency(selectedInvoicePreview.totalTax || selectedInvoicePreview.taxTotal || 0, selectedInvoicePreview.currency)}</span>
                </div>
                <div className="flex justify-between font-bold text-slate-900 border-t border-slate-200 pt-1.5 text-sm">
                  <span>Grand Total:</span>
                  <span className="font-mono font-black text-indigo-950">
                    {formatCurrency(selectedInvoicePreview.grandTotal, selectedInvoicePreview.currency)}
                  </span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 sm:p-6 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between">
              <button
                onClick={() => setSelectedInvoicePreview(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 rounded-xl"
              >
                Close Preview
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownloadPDF(selectedInvoicePreview)}
                  className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-2xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>

                {selectedInvoicePreview.status !== 'PAID' && (
                  <button
                    onClick={() => {
                      const inv = selectedInvoicePreview;
                      setSelectedInvoicePreview(null);
                      handleDirectPay(inv);
                    }}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Pay Online</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- PAYMENT GATEWAYS & INSTANT PAY MODAL ---------------- */}
      {selectedInvoiceForPayment && (
        <PaymentLinkModal
          isOpen={!!selectedInvoiceForPayment}
          onClose={() => setSelectedInvoiceForPayment(null)}
          invoice={selectedInvoiceForPayment}
        />
      )}
    </div>
  );
};
