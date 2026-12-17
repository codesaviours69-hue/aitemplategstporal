import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  Business,
  Customer,
  Product,
  Invoice,
  Expense,
  PaymentRecord,
  TeamMember,
  AuditLog,
  TaxRule,
  BlogPost,
  FAQItem,
  SupportTicket,
  CookieConsent,
} from '../types';
import {
  INITIAL_BUSINESSES,
  INITIAL_CUSTOMERS,
  INITIAL_PRODUCTS,
  INITIAL_INVOICES,
  INITIAL_EXPENSES,
  INITIAL_PAYMENTS,
  INITIAL_TEAM,
  INITIAL_AUDIT_LOGS,
  INITIAL_BLOG_POSTS,
  INITIAL_FAQS,
  INITIAL_SUPPORT_TICKETS,
} from '../data/initialData';
import { INITIAL_TAX_RULES } from '../utils/taxEngine';
import { getViewFromPath, getPathFromView, RouteParams } from '../utils/router';

export type AppView =
  | 'home'
  | 'tools'
  | 'countries'
  | 'country-detail'
  | 'blog'
  | 'blog-post'
  | 'guides'
  | 'faq'
  | 'support'
  | 'about'
  | 'contact'
  | 'legal-terms'
  | 'legal-privacy'
  | 'legal-disclaimer'
  | 'legal-cookies'
  | 'legal-editorial'
  | 'dashboard'
  | 'invoices'
  | 'invoice-new'
  | 'invoice-detail'
  | 'customers'
  | 'customer-detail'
  | 'products'
  | 'expenses'
  | 'payments'
  | 'reports'
  | 'team'
  | 'settings'
  | 'admin'
  | 'client-portal'
  | 'not-found';

export type CalculatorType =
  | 'gst'
  | 'vat'
  | 'sales-tax'
  | 'reverse'
  | 'inclusive-exclusive'
  | 'discount-tax'
  | 'margin-markup'
  | 'currency-tax'
  | 'invoice-calc'
  | 'eway-bill'
  | 'salary-ctc'
  | 'export-lut'
  | 'crypto-tax'
  | 'late-payment'
  | 'cagr-valuation'
  | 'loan-emi'
  | 'freelance-rate'
  | 'subscription-planner';

interface Toast {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
}

interface AppContextType {
  // Navigation & Routing
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  selectedCalculator: CalculatorType;
  setSelectedCalculator: (calc: CalculatorType) => void;
  selectedCountryCode: string;
  setSelectedCountryCode: (code: string) => void;
  selectedBlogSlug: string;
  setSelectedBlogSlug: (slug: string) => void;
  selectedInvoiceId: string | null;
  setSelectedInvoiceId: (id: string | null) => void;
  selectedCustomerId: string | null;
  setSelectedCustomerId: (id: string | null) => void;

  // Search & Modals
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isAiAssistantOpen: boolean;
  setIsAiAssistantOpen: (open: boolean) => void;
  isOnboardingOpen: boolean;
  setIsOnboardingOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalMode: 'login' | 'register';
  setAuthModalMode: (mode: 'login' | 'register') => void;
  isSecurityModalOpen: boolean;
  setIsSecurityModalOpen: (open: boolean) => void;
  isComplianceWizardOpen: boolean;
  setIsComplianceWizardOpen: (open: boolean) => void;

  // User & Auth
  currentUser: User | null;
  loginUser: (email: string, role?: string) => void;
  logoutUser: () => void;
  toggle2FA: () => void;

  // Businesses
  businesses: Business[];
  currentBusiness: Business;
  setCurrentBusinessId: (id: string) => void;
  addBusiness: (biz: Omit<Business, 'id' | 'createdAt'>) => void;
  updateBusiness: (biz: Business) => void;
  deleteBusiness: (id: string) => void;

  // Invoices
  invoices: Invoice[];
  currentBusinessInvoices: Invoice[];
  addInvoice: (invoice: Omit<Invoice, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateInvoice: (invoiceOrId: Invoice | string, partial?: Partial<Invoice>) => void;
  deleteInvoice: (id: string) => void;
  duplicateInvoice: (id: string) => void;
  updateInvoiceStatus: (id: string, status: Invoice['status']) => void;
  bulkDeleteInvoices: (ids: string[]) => void;
  bulkUpdateInvoiceStatus: (ids: string[], status: Invoice['status']) => void;

  // Customers
  customers: Customer[];
  currentBusinessCustomers: Customer[];
  addCustomer: (cust: Omit<Customer, 'id' | 'createdAt' | 'totalInvoiced' | 'totalPaid' | 'outstandingBalance'> | Customer) => string;
  updateCustomer: (custOrId: Customer | string, partial?: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;

  // Products
  products: Product[];
  currentBusinessProducts: Product[];
  addProduct: (prod: Omit<Product, 'id' | 'createdAt'> | Product) => void;
  updateProduct: (prodOrId: Product | string, partial?: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Expenses
  expenses: Expense[];
  currentBusinessExpenses: Expense[];
  addExpense: (exp: Omit<Expense, 'id' | 'createdAt'> | Expense) => void;
  updateExpense: (expOrId: Expense | string, partial?: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;

  // Payments
  payments: PaymentRecord[];
  currentBusinessPayments: PaymentRecord[];
  recordPayment: (payment: Omit<PaymentRecord, 'id' | 'createdAt'>) => void;

  // Team & RBAC
  teamMembers: TeamMember[];
  currentBusinessTeam: TeamMember[];
  addTeamMember: (member: Omit<TeamMember, 'id' | 'addedAt'>) => void;
  updateTeamMemberRole: (id: string, role: TeamMember['role']) => void;
  removeTeamMember: (id: string) => void;

  // Audit Logs
  auditLogs: AuditLog[];
  currentBusinessAuditLogs: AuditLog[];
  logAction: (action: string, entity: string, entityId: string, details?: string) => void;

  // Tax Rules
  taxRules: TaxRule[];
  addTaxRule: (rule: Omit<TaxRule, 'id'>) => void;
  updateTaxRule: (rule: TaxRule) => void;
  deleteTaxRule: (id: string) => void;

  // Blog & Guides CMS
  blogPosts: BlogPost[];
  addBlogPost: (post: Omit<BlogPost, 'id' | 'publishDate'>) => void;
  updateBlogPost: (post: BlogPost) => void;
  deleteBlogPost: (id: string) => void;

  // FAQs
  faqs: FAQItem[];

  // Support Tickets
  supportTickets: SupportTicket[];
  addSupportTicket: (ticket: Omit<SupportTicket, 'id' | 'ticketNumber' | 'createdAt' | 'updatedAt'>) => void;
  updateTicketStatus: (id: string, status: SupportTicket['status']) => void;
  addTicketReply: (ticketId: string, message: string, sender: 'USER' | 'SUPPORT') => void;

  // Cookie Consent
  cookieConsent: CookieConsent;
  updateCookieConsent: (consent: Partial<CookieConsent>) => void;
  isCookieBannerVisible: boolean;
  setIsCookieBannerVisible: (visible: boolean) => void;
  isCookieSettingsOpen: boolean;
  setIsCookieSettingsOpen: (open: boolean) => void;

  // Notifications / Toast
  toasts: Toast[];
  showToast: (message: string, type?: Toast['type']) => void;
  removeToast: (id: string) => void;
}

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return fallback;
  }
  try {
    const item = localStorage.getItem(key);
    if (item !== null && item !== undefined && item !== '') {
      return JSON.parse(item);
    }
  } catch (error) {
    console.error(`Error reading ${key} from localStorage`, error);
  }
  return fallback;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode; initialPath?: string }> = ({ children, initialPath }) => {
  // Read initial route from SSR initialPath or browser URL bar
  const resolvedPath = initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const initialRoute = getViewFromPath(resolvedPath);

  // Navigation State initialized from URL
  const [currentViewState, setCurrentViewState] = useState<AppView>(initialRoute.view);
  const [selectedCalculator, setSelectedCalculator] = useState<CalculatorType>('gst');
  const [selectedCountryCode, setSelectedCountryCodeState] = useState<string>(initialRoute.params?.countryCode || 'IN');
  const [selectedBlogSlug, setSelectedBlogSlugState] = useState<string>(initialRoute.params?.blogSlug || 'what-is-gst-comprehensive-guide');
  const [selectedInvoiceId, setSelectedInvoiceIdState] = useState<string | null>(initialRoute.params?.invoiceId || 'inv-1044');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>('cust-1');

  // Helper function to update state and push URL history
  const setCurrentView = (view: AppView) => {
    setCurrentViewState(view);
    if (typeof window !== 'undefined') {
      const targetPath = getPathFromView(view, {
        countryCode: selectedCountryCode,
        blogSlug: selectedBlogSlug,
        invoiceId: selectedInvoiceId || undefined,
      });
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ view }, '', targetPath);
      }
    }
  };

  const setSelectedCountryCode = (code: string) => {
    setSelectedCountryCodeState(code);
    setCurrentViewState('country-detail');
    if (typeof window !== 'undefined') {
      const targetPath = `/country/${code.toLowerCase()}`;
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ view: 'country-detail', countryCode: code }, '', targetPath);
      }
    }
  };

  const setSelectedBlogSlug = (slug: string) => {
    setSelectedBlogSlugState(slug);
    setCurrentViewState('blog-post');
    if (typeof window !== 'undefined') {
      const targetPath = `/blog/${slug}`;
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ view: 'blog-post', blogSlug: slug }, '', targetPath);
      }
    }
  };

  const setSelectedInvoiceId = (id: string | null) => {
    setSelectedInvoiceIdState(id);
    if (id) {
      setCurrentViewState('invoice-detail');
      if (typeof window !== 'undefined') {
        const targetPath = `/invoices/${id}`;
        if (window.location.pathname !== targetPath) {
          window.history.pushState({ view: 'invoice-detail', invoiceId: id }, '', targetPath);
        }
      }
    }
  };

  // Sync state with Browser Back / Forward buttons (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const route = getViewFromPath(window.location.pathname);
      setCurrentViewState(route.view);
      if (route.params?.countryCode) setSelectedCountryCodeState(route.params.countryCode);
      if (route.params?.blogSlug) setSelectedBlogSlugState(route.params.blogSlug);
      if (route.params?.invoiceId) setSelectedInvoiceIdState(route.params.invoiceId);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const currentView = currentViewState;

  // Modals & Drawers
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);
  const [isComplianceWizardOpen, setIsComplianceWizardOpen] = useState(false);

  // Cookie Consent State
  const [cookieConsent, setCookieConsent] = useState<CookieConsent>(() => {
    return loadFromStorage<CookieConsent>('gth_cookie_consent', {
      necessary: true,
      analytics: true,
      preferences: true,
      advertising: false,
    });
  });
  const [isCookieBannerVisible, setIsCookieBannerVisible] = useState(false);
  const [isCookieSettingsOpen, setIsCookieSettingsOpen] = useState(false);

  useEffect(() => {
    if (typeof localStorage !== 'undefined' && !localStorage.getItem('gth_cookie_consent')) {
      setIsCookieBannerVisible(true);
    }
  }, []);

  // Authenticated User State
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    return loadFromStorage<User | null>('gth_current_user', {
      id: 'usr-1',
      name: 'Workspace Owner',
      email: 'demo@aitemplate.in',
      role: 'OWNER',
      currentBusinessId: 'biz-apex-in',
      twoFactorEnabled: true,
      createdAt: '2025-01-10T10:00:00Z',
    });
  });

  // Business State
  const [businesses, setBusinesses] = useState<Business[]>(() => {
    return loadFromStorage<Business[]>('gth_businesses', INITIAL_BUSINESSES);
  });
  const [currentBusinessId, setCurrentBusinessId] = useState<string>(() => {
    if (typeof localStorage === 'undefined') return 'biz-apex-in';
    return localStorage.getItem('gth_current_biz_id') || 'biz-apex-in';
  });

  // Entities State - Persistent across browser refresh
  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    return loadFromStorage<Invoice[]>('gth_invoices', INITIAL_INVOICES);
  });
  const [customers, setCustomers] = useState<Customer[]>(() => {
    return loadFromStorage<Customer[]>('gth_customers', INITIAL_CUSTOMERS);
  });
  const [products, setProducts] = useState<Product[]>(() => {
    return loadFromStorage<Product[]>('gth_products', INITIAL_PRODUCTS);
  });
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    return loadFromStorage<Expense[]>('gth_expenses', INITIAL_EXPENSES);
  });
  const [payments, setPayments] = useState<PaymentRecord[]>(() => {
    return loadFromStorage<PaymentRecord[]>('gth_payments', INITIAL_PAYMENTS);
  });
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() => {
    return loadFromStorage<TeamMember[]>('gth_team_members', INITIAL_TEAM);
  });
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    return loadFromStorage<AuditLog[]>('gth_audit_logs', INITIAL_AUDIT_LOGS);
  });
  const [taxRules, setTaxRules] = useState<TaxRule[]>(() => {
    return loadFromStorage<TaxRule[]>('gth_tax_rules', INITIAL_TAX_RULES);
  });
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    const loaded = loadFromStorage<BlogPost[]>('gth_blog_posts', INITIAL_BLOG_POSTS);
    const hasOutdatedLength = !Array.isArray(loaded) || loaded.length < INITIAL_BLOG_POSTS.length;
    const hasThinContent = Array.isArray(loaded) && loaded[0] && loaded[0].content.length < 2500;
    if (hasOutdatedLength || hasThinContent) {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('gth_blog_posts', JSON.stringify(INITIAL_BLOG_POSTS));
      }
      return INITIAL_BLOG_POSTS;
    }
    return loaded;
  });
  const [faqs] = useState<FAQItem[]>(INITIAL_FAQS);
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(() => {
    return loadFromStorage<SupportTicket[]>('gth_support_tickets', INITIAL_SUPPORT_TICKETS);
  });

  // Auto-sync persistent states to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('gth_businesses', JSON.stringify(businesses));
    } catch (e) {
      console.error('Failed to sync businesses to storage', e);
    }
  }, [businesses]);

  useEffect(() => {
    try {
      localStorage.setItem('gth_current_biz_id', currentBusinessId);
    } catch (e) {
      console.error('Failed to sync current business ID', e);
    }
  }, [currentBusinessId]);

  useEffect(() => {
    try {
      localStorage.setItem('gth_invoices', JSON.stringify(invoices));
    } catch (e) {
      console.error('Failed to sync invoices to storage', e);
    }
  }, [invoices]);

  useEffect(() => {
    try {
      localStorage.setItem('gth_customers', JSON.stringify(customers));
    } catch (e) {
      console.error('Failed to sync customers to storage', e);
    }
  }, [customers]);

  useEffect(() => {
    try {
      localStorage.setItem('gth_products', JSON.stringify(products));
    } catch (e) {
      console.error('Failed to sync products to storage', e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('gth_expenses', JSON.stringify(expenses));
    } catch (e) {
      console.error('Failed to sync expenses to storage', e);
    }
  }, [expenses]);

  useEffect(() => {
    try {
      localStorage.setItem('gth_payments', JSON.stringify(payments));
    } catch (e) {
      console.error('Failed to sync payments to storage', e);
    }
  }, [payments]);

  useEffect(() => {
    try {
      localStorage.setItem('gth_team_members', JSON.stringify(teamMembers));
    } catch (e) {
      console.error('Failed to sync team members to storage', e);
    }
  }, [teamMembers]);

  useEffect(() => {
    try {
      localStorage.setItem('gth_audit_logs', JSON.stringify(auditLogs));
    } catch (e) {
      console.error('Failed to sync audit logs to storage', e);
    }
  }, [auditLogs]);

  useEffect(() => {
    try {
      localStorage.setItem('gth_tax_rules', JSON.stringify(taxRules));
    } catch (e) {
      console.error('Failed to sync tax rules to storage', e);
    }
  }, [taxRules]);

  useEffect(() => {
    try {
      localStorage.setItem('gth_blog_posts', JSON.stringify(blogPosts));
    } catch (e) {
      console.error('Failed to sync blog posts to storage', e);
    }
  }, [blogPosts]);

  useEffect(() => {
    try {
      localStorage.setItem('gth_support_tickets', JSON.stringify(supportTickets));
    } catch (e) {
      console.error('Failed to sync support tickets to storage', e);
    }
  }, [supportTickets]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('gth_current_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('gth_current_user');
      }
    } catch (e) {
      console.error('Failed to sync user to storage', e);
    }
  }, [currentUser]);

  // Toast Notifications
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: Toast['type'] = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const currentBusiness =
    businesses.find((b) => b.id === currentBusinessId) || businesses[0] || INITIAL_BUSINESSES[0];

  // Filtered by active business
  const currentBusinessInvoices = invoices.filter((i) => i.businessId === currentBusiness.id);
  const currentBusinessCustomers = customers.filter((c) => c.businessId === currentBusiness.id);
  const currentBusinessProducts = products.filter((p) => p.businessId === currentBusiness.id);
  const currentBusinessExpenses = expenses.filter((e) => e.businessId === currentBusiness.id);
  const currentBusinessPayments = payments.filter((p) => p.businessId === currentBusiness.id);
  const currentBusinessTeam = teamMembers.filter((t) => t.businessId === currentBusiness.id);
  const currentBusinessAuditLogs = auditLogs.filter((l) => l.businessId === currentBusiness.id);

  // Audit Log helper
  const logAction = (action: string, entity: string, entityId: string, details?: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      businessId: currentBusiness.id,
      userId: currentUser ? currentUser.id : 'anonymous',
      userName: currentUser ? currentUser.name : 'System/Guest',
      action,
      entity,
      entityId,
      timestamp: new Date().toISOString(),
      details,
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // Auth Handlers
  const loginUser = (email: string, role: string = 'OWNER') => {
    const user: User = {
      id: `usr-${Date.now()}`,
      name: email.split('@')[0].replace('.', ' ').replace(/^./, (str) => str.toUpperCase()),
      email,
      role: role as any,
      currentBusinessId: currentBusiness.id,
      twoFactorEnabled: false,
      createdAt: new Date().toISOString(),
    };
    setCurrentUser(user);
    showToast(`Welcome back, ${user.name}!`, 'success');
    logAction('User Login', 'Auth', user.id, `Signed in as ${user.email}`);
  };

  const logoutUser = () => {
    if (currentUser) {
      logAction('User Logout', 'Auth', currentUser.id, 'Logged out');
    }
    setCurrentUser(null);
    showToast('Logged out successfully', 'info');
    setCurrentView('home');
  };

  const toggle2FA = () => {
    if (!currentUser) return;
    const updated = { ...currentUser, twoFactorEnabled: !currentUser.twoFactorEnabled };
    setCurrentUser(updated);
    showToast(
      updated.twoFactorEnabled ? 'Two-factor authentication enabled' : 'Two-factor authentication disabled',
      'success'
    );
    logAction('Updated 2FA Settings', 'Security', currentUser.id);
  };

  // Business CRUD
  const addBusiness = (biz: Omit<Business, 'id' | 'createdAt'>) => {
    const id = `biz-${Date.now()}`;
    const newBiz: Business = {
      ...biz,
      id,
      createdAt: new Date().toISOString(),
    };
    setBusinesses((prev) => [...prev, newBiz]);
    setCurrentBusinessId(id);
    showToast(`Business "${newBiz.name}" created successfully`, 'success');
    logAction('Created Business', 'Business', id, `Registered ${newBiz.name}`);
  };

  const updateBusiness = (biz: Business) => {
    setBusinesses((prev) => prev.map((b) => (b.id === biz.id ? biz : b)));
    showToast(`Business "${biz.name}" updated`, 'success');
    logAction('Updated Business Profile', 'Business', biz.id);
  };

  const deleteBusiness = (id: string) => {
    if (businesses.length <= 1) {
      showToast('Cannot delete the only business workspace', 'warning');
      return;
    }
    const biz = businesses.find((b) => b.id === id);
    setBusinesses((prev) => prev.filter((b) => b.id !== id));
    const remaining = businesses.filter((b) => b.id !== id);
    if (remaining.length > 0) {
      setCurrentBusinessId(remaining[0].id);
    }
    showToast(`Business "${biz?.name || id}" removed`, 'info');
  };

  // Invoices CRUD
  const addInvoice = (invoiceData: Omit<Invoice, 'id' | 'createdAt' | 'updatedAt'>) => {
    const id = `inv-${Date.now()}`;
    const newInvoice: Invoice = {
      ...invoiceData,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setInvoices((prev) => [newInvoice, ...prev]);

    // Update customer outstanding balances
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id === newInvoice.customerId) {
          return {
            ...c,
            totalInvoiced: c.totalInvoiced + newInvoice.grandTotal,
            outstandingBalance: c.outstandingBalance + newInvoice.balanceDue,
          };
        }
        return c;
      })
    );

    showToast(`Invoice ${newInvoice.invoiceNumber} created successfully`, 'success');
    logAction('Created Invoice', 'Invoice', id, `Invoice for ${newInvoice.customerName} (${newInvoice.currency} ${newInvoice.grandTotal})`);
    return id;
  };

  const updateInvoice = (invoiceOrId: Invoice | string, partial?: Partial<Invoice>) => {
    if (typeof invoiceOrId === 'string' && partial) {
      setInvoices((prev) =>
        prev.map((inv) =>
          inv.id === invoiceOrId ? { ...inv, ...partial, updatedAt: new Date().toISOString() } : inv
        )
      );
      const target = invoices.find((i) => i.id === invoiceOrId);
      showToast(`Invoice ${target?.invoiceNumber || invoiceOrId} updated`, 'success');
      logAction('Updated Invoice', 'Invoice', invoiceOrId);
    } else {
      const updated = invoiceOrId as Invoice;
      setInvoices((prev) =>
        prev.map((inv) => (inv.id === updated.id ? { ...inv, ...updated, updatedAt: new Date().toISOString() } : inv))
      );
      showToast(`Invoice ${updated.invoiceNumber} updated`, 'success');
      logAction('Updated Invoice', 'Invoice', updated.id);
    }
  };

  const deleteInvoice = (id: string) => {
    const target = invoices.find((i) => i.id === id);
    setInvoices((prev) => prev.filter((i) => i.id !== id));
    setSelectedInvoiceId(selectedInvoiceId === id ? null : selectedInvoiceId);
    showToast(`Invoice ${target?.invoiceNumber || id} deleted successfully`, 'info');
    logAction('Deleted Invoice', 'Invoice', id);
  };

  const duplicateInvoice = (id: string) => {
    const target = invoices.find((i) => i.id === id);
    if (!target) return;
    const newInvNum = `${currentBusiness.invoiceSettings.prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
    const duplicated: Invoice = {
      ...target,
      id: `inv-${Date.now()}`,
      invoiceNumber: newInvNum,
      issueDate: new Date().toISOString().split('T')[0],
      status: 'DRAFT',
      amountPaid: 0,
      balanceDue: target.grandTotal,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setInvoices((prev) => [duplicated, ...prev]);
    showToast(`Duplicated as draft ${newInvNum}`, 'success');
    logAction('Duplicated Invoice', 'Invoice', duplicated.id, `Cloned from ${target.invoiceNumber}`);
  };

  const updateInvoiceStatus = (id: string, status: Invoice['status']) => {
    setInvoices((prev) =>
      prev.map((i) => {
        if (i.id === id) {
          const isPaid = status === 'PAID';
          return {
            ...i,
            status,
            amountPaid: isPaid ? i.grandTotal : i.amountPaid,
            balanceDue: isPaid ? 0 : i.grandTotal - i.amountPaid,
            updatedAt: new Date().toISOString(),
          };
        }
        return i;
      })
    );
    showToast(`Invoice status changed to ${status}`, 'info');
    logAction('Updated Invoice Status', 'Invoice', id, `Status: ${status}`);
  };

  const bulkDeleteInvoices = (ids: string[]) => {
    if (!ids || ids.length === 0) return;
    setInvoices((prev) => prev.filter((i) => !ids.includes(i.id)));
    showToast(`${ids.length} invoice(s) deleted`, 'info');
    logAction('Bulk Deleted Invoices', 'Invoice', ids.join(','), `Count: ${ids.length}`);
  };

  const bulkUpdateInvoiceStatus = (ids: string[], status: Invoice['status']) => {
    if (!ids || ids.length === 0) return;
    setInvoices((prev) =>
      prev.map((i) => {
        if (ids.includes(i.id)) {
          const isPaid = status === 'PAID';
          return {
            ...i,
            status,
            amountPaid: isPaid ? i.grandTotal : i.amountPaid,
            balanceDue: isPaid ? 0 : i.grandTotal - i.amountPaid,
            updatedAt: new Date().toISOString(),
          };
        }
        return i;
      })
    );
    showToast(`Updated status for ${ids.length} invoice(s) to ${status}`, 'success');
    logAction('Bulk Updated Invoices Status', 'Invoice', ids.join(','), `Status: ${status}`);
  };

  // Customers CRUD
  const addCustomer = (custData: Omit<Customer, 'id' | 'createdAt' | 'totalInvoiced' | 'totalPaid' | 'outstandingBalance'> | Customer) => {
    const id = 'id' in custData && custData.id ? custData.id : `cust-${Date.now()}`;
    const newCust: Customer = {
      totalInvoiced: 0,
      totalPaid: 0,
      outstandingBalance: 0,
      ...custData,
      id,
      createdAt: 'createdAt' in custData && custData.createdAt ? custData.createdAt : new Date().toISOString(),
    };
    setCustomers((prev) => [...prev, newCust]);
    showToast(`Customer "${newCust.name}" added`, 'success');
    logAction('Added Customer', 'Customer', id, newCust.name);
    return id;
  };

  const updateCustomer = (custOrId: Customer | string, partial?: Partial<Customer>) => {
    setCustomers((prev) =>
      prev.map((c) => {
        if (typeof custOrId === 'string') {
          if (c.id === custOrId) {
            return { ...c, ...partial };
          }
          return c;
        } else {
          if (c.id === custOrId.id) {
            return { ...c, ...custOrId };
          }
          return c;
        }
      })
    );
    const targetName = typeof custOrId === 'string' ? partial?.name : custOrId.name;
    showToast(`Customer ${targetName ? `"${targetName}" ` : ''}updated`, 'success');
    logAction('Updated Customer', 'Customer', typeof custOrId === 'string' ? custOrId : custOrId.id);
  };

  const deleteCustomer = (id: string) => {
    const target = customers.find((c) => c.id === id);
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    showToast(`Customer "${target?.name || id}" removed`, 'info');
    logAction('Deleted Customer', 'Customer', id);
  };

  // Products CRUD
  const addProduct = (prodData: Omit<Product, 'id' | 'createdAt'> | Product) => {
    const id = 'id' in prodData && prodData.id ? prodData.id : `prod-${Date.now()}`;
    const newProd: Product = {
      ...prodData,
      id,
      createdAt: 'createdAt' in prodData && prodData.createdAt ? prodData.createdAt : new Date().toISOString(),
    };
    setProducts((prev) => [...prev, newProd]);
    showToast(`Product/Service "${newProd.name}" added`, 'success');
    logAction('Added Product', 'Catalog', id, newProd.name);
  };

  const updateProduct = (prodOrId: Product | string, partial?: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (typeof prodOrId === 'string') {
          if (p.id === prodOrId) {
            return { ...p, ...partial };
          }
          return p;
        } else {
          if (p.id === prodOrId.id) {
            return { ...p, ...prodOrId };
          }
          return p;
        }
      })
    );
    const targetName = typeof prodOrId === 'string' ? partial?.name : prodOrId.name;
    showToast(`Product ${targetName ? `"${targetName}" ` : ''}updated`, 'success');
    logAction('Updated Product', 'Catalog', typeof prodOrId === 'string' ? prodOrId : prodOrId.id);
  };

  const deleteProduct = (id: string) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast(`Product "${target?.name || id}" removed`, 'info');
    logAction('Deleted Product', 'Catalog', id);
  };

  // Expenses CRUD
  const addExpense = (expData: Omit<Expense, 'id' | 'createdAt'> | Expense) => {
    const id = 'id' in expData && expData.id ? expData.id : `exp-${Date.now()}`;
    const newExp: Expense = {
      ...expData,
      id,
      createdAt: 'createdAt' in expData && expData.createdAt ? expData.createdAt : new Date().toISOString(),
    };
    setExpenses((prev) => [newExp, ...prev]);
    showToast(`Expense recorded: ${newExp.vendor} (${newExp.currency} ${newExp.amount})`, 'success');
    logAction('Recorded Expense', 'Expense', id, `${newExp.vendor} - ${newExp.description}`);
  };

  const updateExpense = (expOrId: Expense | string, partial?: Partial<Expense>) => {
    setExpenses((prev) =>
      prev.map((e) => {
        if (typeof expOrId === 'string') {
          if (e.id === expOrId) {
            return { ...e, ...partial };
          }
          return e;
        } else {
          if (e.id === expOrId.id) {
            return { ...e, ...expOrId };
          }
          return e;
        }
      })
    );
    showToast(`Expense updated`, 'success');
    logAction('Updated Expense', 'Expense', typeof expOrId === 'string' ? expOrId : expOrId.id);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
    showToast(`Expense removed`, 'info');
    logAction('Deleted Expense', 'Expense', id);
  };

  // Payment record
  const recordPayment = (paymentData: Omit<PaymentRecord, 'id' | 'createdAt'>) => {
    const id = `pay-${Date.now()}`;
    const newPay: PaymentRecord = {
      ...paymentData,
      id,
      createdAt: new Date().toISOString(),
    };
    setPayments((prev) => [newPay, ...prev]);

    // Update invoice paid & balance
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id === newPay.invoiceId) {
          const newAmountPaid = inv.amountPaid + newPay.amount;
          const newBalance = Math.max(0, inv.grandTotal - newAmountPaid);
          const newStatus = newBalance === 0 ? 'PAID' : 'PARTIALLY_PAID';
          return {
            ...inv,
            amountPaid: newAmountPaid,
            balanceDue: newBalance,
            status: newStatus,
            updatedAt: new Date().toISOString(),
          };
        }
        return inv;
      })
    );

    showToast(`Payment of ${newPay.currency} ${newPay.amount} recorded for ${newPay.invoiceNumber}`, 'success');
    logAction('Recorded Payment', 'Payment', id, `Amount: ${newPay.amount}, Method: ${newPay.paymentMethod}`);
  };

  // Team Member CRUD
  const addTeamMember = (memberData: Omit<TeamMember, 'id' | 'addedAt'>) => {
    const id = `team-${Date.now()}`;
    const newMember: TeamMember = {
      ...memberData,
      id,
      addedAt: new Date().toISOString(),
    };
    setTeamMembers((prev) => [...prev, newMember]);
    showToast(`Invitation sent to ${newMember.email}`, 'success');
    logAction('Invited Team Member', 'Team', id, `${newMember.name} as ${newMember.role}`);
  };

  const updateTeamMemberRole = (id: string, role: TeamMember['role']) => {
    setTeamMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role } : m)));
    showToast(`Team member role updated to ${role}`, 'success');
    logAction('Updated Team Role', 'Team', id, `New role: ${role}`);
  };

  const removeTeamMember = (id: string) => {
    setTeamMembers((prev) => prev.filter((m) => m.id !== id));
    showToast(`Team member removed`, 'info');
    logAction('Removed Team Member', 'Team', id);
  };

  // Tax Rules CRUD
  const addTaxRule = (ruleData: Omit<TaxRule, 'id'>) => {
    const id = `rule-${Date.now()}`;
    const newRule: TaxRule = { ...ruleData, id };
    setTaxRules((prev) => [...prev, newRule]);
    showToast(`Tax Rule "${newRule.name}" added to engine`, 'success');
    logAction('Created Tax Rule', 'TaxEngine', id, newRule.name);
  };

  const updateTaxRule = (updated: TaxRule) => {
    setTaxRules((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
    showToast(`Tax Rule "${updated.name}" updated`, 'success');
    logAction('Updated Tax Rule', 'TaxEngine', updated.id);
  };

  const deleteTaxRule = (id: string) => {
    setTaxRules((prev) => prev.filter((r) => r.id !== id));
    showToast(`Tax Rule removed`, 'info');
    logAction('Deleted Tax Rule', 'TaxEngine', id);
  };

  // Blog CMS CRUD
  const addBlogPost = (postData: Omit<BlogPost, 'id' | 'publishDate'>) => {
    const id = `post-${Date.now()}`;
    const newPost: BlogPost = {
      ...postData,
      id,
      publishDate: new Date().toISOString().split('T')[0],
    };
    setBlogPosts((prev) => [newPost, ...prev]);
    showToast(`Article "${newPost.title}" published to CMS`, 'success');
    logAction('Published Article', 'CMS', id, newPost.title);
  };

  const updateBlogPost = (updated: BlogPost) => {
    setBlogPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    showToast(`Article updated`, 'success');
  };

  const deleteBlogPost = (id: string) => {
    setBlogPosts((prev) => prev.filter((p) => p.id !== id));
    showToast(`Article deleted`, 'info');
  };

  // Support Tickets
  const addSupportTicket = (ticketData: Omit<SupportTicket, 'id' | 'ticketNumber' | 'createdAt' | 'updatedAt'>) => {
    const id = `tkt-${Date.now()}`;
    const num = `TKT-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    const newTicket: SupportTicket = {
      ...ticketData,
      id,
      ticketNumber: num,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      replies: [
        {
          id: `rep-auto`,
          sender: 'SUPPORT',
          senderName: 'AITemplate.in Desk',
          message: 'Thank you for reaching out. A ticket has been created and our tax support engineering team will review it shortly.',
          createdAt: new Date().toISOString(),
        }
      ],
    };
    setSupportTickets((prev) => [newTicket, ...prev]);
    showToast(`Ticket ${num} created successfully`, 'success');
  };

  const updateTicketStatus = (id: string, status: SupportTicket['status']) => {
    setSupportTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t))
    );
    showToast(`Ticket status set to ${status}`, 'info');
  };

  const addTicketReply = (ticketId: string, message: string, sender: 'USER' | 'SUPPORT') => {
    const newReply = {
      id: `rep-${Date.now()}`,
      sender,
      senderName: sender === 'USER' ? (currentUser?.name || 'User') : 'GlobalTaxHub Support Specialist',
      message,
      createdAt: new Date().toISOString(),
    };
    setSupportTickets((prev) =>
      prev.map((t) => {
        if (t.id === ticketId) {
          return {
            ...t,
            updatedAt: new Date().toISOString(),
            replies: [...(t.replies || []), newReply],
          };
        }
        return t;
      })
    );
    showToast('Reply added', 'success');
  };

  // Cookie Consent Handlers
  const updateCookieConsent = (consent: Partial<CookieConsent>) => {
    const updated = { ...cookieConsent, ...consent, respondedAt: new Date().toISOString() };
    setCookieConsent(updated);
    localStorage.setItem('gth_cookie_consent', JSON.stringify(updated));
    setIsCookieBannerVisible(false);
    setIsCookieSettingsOpen(false);
    showToast('Cookie preferences saved', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        selectedCalculator,
        setSelectedCalculator,
        selectedCountryCode,
        setSelectedCountryCode,
        selectedBlogSlug,
        setSelectedBlogSlug,
        selectedInvoiceId,
        setSelectedInvoiceId,
        selectedCustomerId,
        setSelectedCustomerId,

        isSearchOpen,
        setIsSearchOpen,
        isAiAssistantOpen,
        setIsAiAssistantOpen,
        isOnboardingOpen,
        setIsOnboardingOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        isSecurityModalOpen,
        setIsSecurityModalOpen,
        isComplianceWizardOpen,
        setIsComplianceWizardOpen,

        currentUser,
        loginUser,
        logoutUser,
        toggle2FA,

        businesses,
        currentBusiness,
        setCurrentBusinessId,
        addBusiness,
        updateBusiness,
        deleteBusiness,

        invoices,
        currentBusinessInvoices,
        addInvoice,
        updateInvoice,
        deleteInvoice,
        duplicateInvoice,
        updateInvoiceStatus,
        bulkDeleteInvoices,
        bulkUpdateInvoiceStatus,

        customers,
        currentBusinessCustomers,
        addCustomer,
        updateCustomer,
        deleteCustomer,

        products,
        currentBusinessProducts,
        addProduct,
        updateProduct,
        deleteProduct,

        expenses,
        currentBusinessExpenses,
        addExpense,
        updateExpense,
        deleteExpense,

        payments,
        currentBusinessPayments,
        recordPayment,

        teamMembers,
        currentBusinessTeam,
        addTeamMember,
        updateTeamMemberRole,
        removeTeamMember,

        auditLogs,
        currentBusinessAuditLogs,
        logAction,

        taxRules,
        addTaxRule,
        updateTaxRule,
        deleteTaxRule,

        blogPosts,
        addBlogPost,
        updateBlogPost,
        deleteBlogPost,

        faqs,

        supportTickets,
        addSupportTicket,
        updateTicketStatus,
        addTicketReply,

        cookieConsent,
        updateCookieConsent,
        isCookieBannerVisible,
        setIsCookieBannerVisible,
        isCookieSettingsOpen,
        setIsCookieSettingsOpen,

        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppContextProvider = AppProvider;

