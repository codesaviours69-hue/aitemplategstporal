export type TaxSystemType = 'GST' | 'VAT' | 'SALES_TAX' | 'CUSTOM';

export type UserRole = 'OWNER' | 'ADMIN' | 'ACCOUNTANT' | 'EMPLOYEE' | 'VIEWER' | 'AUDITOR';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  currentBusinessId: string;
  twoFactorEnabled?: boolean;
  createdAt: string;
}

export interface Business {
  id: string;
  name: string;
  legalName?: string;
  country: string; // ISO 2 code (e.g. IN, GB, US, AE, etc.)
  stateProvince?: string;
  taxType: TaxSystemType;
  taxNumber: string; // GSTIN / VAT ID / EIN
  taxRegistered: boolean;
  currency: string; // USD, EUR, GBP, INR, etc.
  email: string;
  phone?: string;
  website?: string;
  invoicePrefix?: string;
  nextInvoiceNumber?: number;
  twoFactorEnabled?: boolean;
  address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  invoiceSettings?: {
    prefix: string;
    nextNumber: number;
    defaultTerms: string;
    defaultNotes: string;
    bankDetails?: string;
    accentColor?: string;
  };
  bankDetails?: {
    bankName: string;
    accountName: string;
    accountNumber: string;
    ifscOrSwift?: string;
  };
  createdAt: string;
}

export interface TaxComponent {
  name: string; // e.g. "CGST", "SGST", "IGST", "State Tax", "Local Tax", "Federal GST", "PST"
  rate: number; // percentage, e.g. 9
  amount: number;
}

export interface TaxBreakdown {
  taxName: string;
  totalRate: number;
  totalTax: number;
  subtotal: number;
  grossTotal: number;
  components: TaxComponent[];
  isReverseCharge?: boolean;
  notes?: string;
  // Aliases for convenience
  netAmount: number;
  taxAmount: number;
  grossAmount: number;
}

export interface TaxRule {
  id: string;
  countryCode: string;
  countryName?: string;
  region?: string; // State or Province if applicable
  taxType?: TaxSystemType;
  taxName?: string;
  rate?: number;
  standardRate?: number;
  category?: string;
  threshold?: string;
  name?: string;
  description?: string;
  components?: { name: string; sharePercent: number }[]; // For split taxes like CGST/SGST (50/50)
  effectiveDate?: string;
  sourceAuthority?: string;
  sourceUrl?: string;
  isCompound?: boolean;
  isActive?: boolean;
  lastUpdated?: string;
}

export interface CountryTaxInfo {
  code: string;
  name: string;
  flag: string;
  currency: string;
  currencySymbol: string;
  taxSystem: TaxSystemType;
  taxName: string; // "GST", "VAT", "Sales Tax"
  standardRate: number;
  reducedRates?: number[];
  rates?: number[]; // Combined list of standard + reduced rates
  taxAuthority: string;
  authorityUrl: string;
  registrationThreshold: string;
  filingPeriod: string;
  description: string;
  rulesOverview: string[];
  exemptions: string[];
  invoiceRequirements: string[];
  lastUpdated: string;
}

export interface Customer {
  id: string;
  businessId: string;
  name: string;
  companyName?: string;
  email: string;
  phone?: string;
  taxNumber?: string;
  country?: string;
  stateProvince?: string;
  currency?: string;
  billingAddress: {
    street: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
  };
  shippingAddress?: {
    street: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
  };
  notes?: string;
  totalInvoiced?: number;
  totalPaid?: number;
  outstandingBalance?: number;
  createdAt?: string;
}

export interface Product {
  id: string;
  businessId: string;
  type: 'PRODUCT' | 'SERVICE' | 'GOODS';
  name: string;
  sku?: string;
  hsnSacCode?: string; // HSN code for goods, SAC for services
  description?: string;
  category?: string;
  unitPrice: number;
  costPrice?: number;
  taxRate: number; // default rate percentage
  taxCategory?: string;
  unit?: string; // 'unit', 'hrs', 'pcs', 'kg', 'box', 'month'
  stock?: number;
  status?: 'ACTIVE' | 'ARCHIVED';
  createdAt?: string;
}

export type InvoiceStatus = 'DRAFT' | 'SENT' | 'VIEWED' | 'PARTIALLY_PAID' | 'PAID' | 'OVERDUE' | 'CANCELLED';

export interface InvoiceItem {
  id: string;
  productId?: string;
  description: string;
  hsnSacCode?: string;
  quantity: number;
  unitPrice: number;
  discountPercent?: number;
  taxRate: number;
  taxAmount?: number;
  lineTotal?: number;
  total?: number;
}

export type InvoiceLineItem = InvoiceItem;

export interface Invoice {
  id: string;
  businessId: string;
  invoiceNumber: string;
  customerId?: string;
  customerName: string;
  customerEmail?: string;
  customerTaxNumber?: string;
  customerAddress?: any;
  taxType?: string;
  issueDate: string;
  dueDate: string;
  currency: string;
  currencySymbol?: string;
  items: InvoiceItem[];
  subtotal?: number;
  subTotal?: number;
  discountTotal?: number;
  discountType?: 'PERCENT' | 'FIXED';
  discountValue?: number;
  shippingFee?: number;
  taxTotal?: number;
  totalTax?: number;
  taxBreakdown?: TaxComponent[];
  grandTotal: number;
  amountPaid: number;
  balanceDue: number;
  status: InvoiceStatus;
  notes?: string;
  terms?: string;
  paymentDetails?: string;
  isReverseCharge?: boolean;
  isExportUnderLUT?: boolean;
  exchangeRate?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface PaymentRecord {
  id: string;
  businessId: string;
  invoiceId: string;
  invoiceNumber: string;
  customerName: string;
  amount: number;
  currency: string;
  paymentDate: string;
  paymentMethod: 'BANK_TRANSFER' | 'CREDIT_CARD' | 'CASH' | 'PAYPAL' | 'STRIPE' | 'CHEQUE' | 'OTHER' | string;
  referenceNumber?: string;
  notes?: string;
  createdAt: string;
}

export type ExpenseCategory = 
  | 'Office Supplies'
  | 'Software & Subscriptions'
  | 'Software & Cloud SaaS'
  | 'Marketing & Advertising'
  | 'Travel & Meals'
  | 'Shipping & Logistics'
  | 'Utilities & Internet'
  | 'Equipment & Hardware'
  | 'Salaries & Contractors'
  | 'Professional Services'
  | 'Legal & Accounting Advisory'
  | 'Office & Infrastructure'
  | 'Travel & Logistics'
  | 'Raw Materials'
  | 'Taxes & Licenses'
  | 'Other'
  | string;

export interface Expense {
  id: string;
  businessId: string;
  date: string;
  vendor: string;
  vendorTaxNumber?: string;
  category: ExpenseCategory;
  description?: string;
  amount: number;
  currency: string;
  taxRate: number;
  taxAmount?: number;
  taxPaid?: number; // Input tax eligible for offset
  isTaxDeductible: boolean;
  paymentMethod?: string;
  receiptName?: string;
  notes?: string;
  createdAt?: string;
}

export interface TeamMember {
  id: string;
  businessId: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'ACTIVE' | 'INVITED' | 'SUSPENDED';
  addedAt?: string;
  lastActive?: string;
}

export interface AuditLog {
  id: string;
  businessId: string;
  userId: string;
  userName: string;
  action: string;
  entity: string;
  entityId: string;
  timestamp: string;
  details?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  authorRole?: string;
  publishDate: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'GST' | 'VAT' | 'Sales Tax' | 'Invoicing' | 'Calculators' | 'Compliance' | string;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  userId?: string;
  userName?: string;
  name?: string;
  userEmail?: string;
  email?: string;
  subject: string;
  message: string;
  category: 'Billing' | 'Tax Question' | 'Invoice Issue' | 'Bug Report' | 'Feature Request' | 'General' | string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED' | string;
  priority?: 'LOW' | 'MEDIUM' | 'HIGH' | string;
  createdAt?: string;
  updatedAt?: string;
  replies?: {
    id: string;
    sender: 'USER' | 'SUPPORT';
    senderName: string;
    message: string;
    createdAt: string;
  }[];
}

export interface CookieConsent {
  necessary: boolean;
  analytics: boolean;
  preferences: boolean;
  advertising: boolean;
  respondedAt?: string;
}

export interface CurrencyConfig {
  code: string;
  name: string;
  symbol: string;
  rateToUSD: number; // Base USD
  decimals: number;
}
