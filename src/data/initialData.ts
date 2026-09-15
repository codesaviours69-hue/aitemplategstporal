import { Business, Customer, Product, Invoice, Expense, PaymentRecord, TeamMember, AuditLog, BlogPost, FAQItem, SupportTicket } from '../types';

export const INITIAL_BUSINESSES: Business[] = [
  {
    id: 'biz-apex-in',
    name: 'Apex Global Technologies',
    legalName: 'Apex Global Technologies Private Limited',
    country: 'IN',
    stateProvince: 'Maharashtra (27)',
    taxType: 'GST',
    taxNumber: '27AABCA1234F1Z8',
    taxRegistered: true,
    currency: 'INR',
    email: 'billing@apexglobal.tech',
    phone: '+91 22 6123 4567',
    website: 'https://apexglobal.tech',
    address: {
      street: 'Tower 3, Infinity Tech Park, Mindspace, Malad West',
      city: 'Mumbai',
      state: 'Maharashtra',
      postalCode: '400064',
      country: 'India',
    },
    invoiceSettings: {
      prefix: 'AGT-INV',
      nextNumber: 1045,
      defaultTerms: 'Payment due within 15 days of invoice date. 1.5% interest per month on overdue invoices.',
      defaultNotes: 'Thank you for choosing Apex Global Technologies. All disputes subject to Mumbai jurisdiction.',
      bankDetails: 'HDFC Bank | A/C: 50200012345678 | IFSC: HDFC0000123 | Branch: Mindspace Mumbai',
      accentColor: '#1e40af',
    },
    createdAt: '2025-01-10T10:00:00Z',
  },
  {
    id: 'biz-vantage-uk',
    name: 'Vantage Digital Media UK',
    legalName: 'Vantage Digital Media Ltd',
    country: 'GB',
    stateProvince: 'Greater London',
    taxType: 'VAT',
    taxNumber: 'GB 987 6543 21',
    taxRegistered: true,
    currency: 'GBP',
    email: 'accounts@vantagedigital.co.uk',
    phone: '+44 20 7946 0912',
    website: 'https://vantagedigital.co.uk',
    address: {
      street: '45 Finsbury Square, Moorgate',
      city: 'London',
      state: 'Greater London',
      postalCode: 'EC2A 1PX',
      country: 'United Kingdom',
    },
    invoiceSettings: {
      prefix: 'VDM-UK',
      nextNumber: 204,
      defaultTerms: 'Strictly 30 days net from invoice date. BACS payments preferred.',
      defaultNotes: 'Registered in England and Wales No. 08123456. Making Tax Digital compliant invoice.',
      bankDetails: 'Barclays Bank UK | Sort Code: 20-00-00 | Account No: 83920194 | IBAN: GB33BARC20000083920194',
      accentColor: '#0f766e',
    },
    createdAt: '2025-02-15T09:30:00Z',
  },
  {
    id: 'biz-solaris-us',
    name: 'Solaris Cloud Solutions',
    legalName: 'Solaris Cloud Solutions Inc.',
    country: 'US',
    stateProvince: 'California (CA)',
    taxType: 'SALES_TAX',
    taxNumber: 'EIN-94-3829104',
    taxRegistered: true,
    currency: 'USD',
    email: 'finance@solariscloud.io',
    phone: '+1 (415) 890-3400',
    website: 'https://solariscloud.io',
    address: {
      street: '500 Howard Street, Suite 400',
      city: 'San Francisco',
      state: 'California',
      postalCode: '94105',
      country: 'United States',
    },
    invoiceSettings: {
      prefix: 'SCS-US',
      nextNumber: 840,
      defaultTerms: 'Net 30. Wire transfer or ACH payment instructions below.',
      defaultNotes: 'Thank you for your business. For billing inquiries, contact finance@solariscloud.io.',
      bankDetails: 'Silicon Valley Bank / First Citizens | Routing (ABA): 121000358 | Account: 4092817291',
      accentColor: '#4338ca',
    },
    createdAt: '2025-03-01T14:00:00Z',
  },
  {
    id: 'biz-gulf-ae',
    name: 'Gulf Horizon General Trading',
    legalName: 'Gulf Horizon General Trading FZ-LLC',
    country: 'AE',
    stateProvince: 'Dubai',
    taxType: 'VAT',
    taxNumber: '100234567800003',
    taxRegistered: true,
    currency: 'AED',
    email: 'invoicing@gulfhorizon.ae',
    phone: '+971 4 398 7654',
    website: 'https://gulfhorizon.ae',
    address: {
      street: 'Office 1204, Concord Tower, Dubai Media City',
      city: 'Dubai',
      state: 'Dubai',
      postalCode: 'PO Box 500123',
      country: 'United Arab Emirates',
    },
    invoiceSettings: {
      prefix: 'GH-TAX',
      nextNumber: 512,
      defaultTerms: 'Payment due on presentation of Tax Invoice.',
      defaultNotes: 'Federal Tax Authority Approved Tax Invoice format. Amounts in AED.',
      bankDetails: 'Emirates NBD | IBAN: AE250260000100293847561 | SWIFT: EBILAEAD',
      accentColor: '#b45309',
    },
    createdAt: '2025-04-12T11:00:00Z',
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    businessId: 'biz-apex-in',
    name: 'Rohit Sharma',
    companyName: 'Zenith Logistics Solutions Ltd',
    email: 'rohit.s@zenithlogistics.in',
    phone: '+91 98200 11223',
    taxNumber: '27AAACZ9876E1ZT', // Intra-state Maharashtra
    country: 'India',
    stateProvince: 'Maharashtra (27)',
    currency: 'INR',
    billingAddress: {
      street: '7th Floor, Express Towers, Nariman Point',
      city: 'Mumbai',
      state: 'Maharashtra',
      postalCode: '400021',
      country: 'India',
    },
    totalInvoiced: 485000,
    totalPaid: 485000,
    outstandingBalance: 0,
    createdAt: '2025-02-01T10:00:00Z',
  },
  {
    id: 'cust-2',
    businessId: 'biz-apex-in',
    name: 'Ananya Deshmukh',
    companyName: 'CyberSpire Infotech Bangalore',
    email: 'ananya@cyberspire.com',
    phone: '+91 80 4123 9988',
    taxNumber: '29AABCC4567D1Z2', // Inter-state Karnataka (IGST)
    country: 'India',
    stateProvince: 'Karnataka (29)',
    currency: 'INR',
    billingAddress: {
      street: 'Outer Ring Road, Bellandur',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560103',
      country: 'India',
    },
    totalInvoiced: 354000,
    totalPaid: 200000,
    outstandingBalance: 154000,
    createdAt: '2025-02-10T12:30:00Z',
  },
  {
    id: 'cust-3',
    businessId: 'biz-apex-in',
    name: 'David Miller',
    companyName: 'Pacific Rim Ventures Ltd',
    email: 'david@pacificrim.sg',
    phone: '+65 6789 0123',
    taxNumber: 'M90372819X', // Export of services (0% GST with LUT)
    country: 'Singapore',
    currency: 'INR',
    billingAddress: {
      street: '10 Marina Boulevard, Marina Bay Financial Centre',
      city: 'Singapore',
      state: 'Central',
      postalCode: '018983',
      country: 'Singapore',
    },
    totalInvoiced: 820000,
    totalPaid: 820000,
    outstandingBalance: 0,
    createdAt: '2025-03-05T08:00:00Z',
  },
  {
    id: 'cust-4',
    businessId: 'biz-vantage-uk',
    name: 'Oliver Wright',
    companyName: 'Camden Creative Agency Ltd',
    email: 'oliver@camdencreative.co.uk',
    phone: '+44 20 8912 3456',
    taxNumber: 'GB 345 6789 01',
    country: 'United Kingdom',
    currency: 'GBP',
    billingAddress: {
      street: '12 Chalk Farm Road',
      city: 'London',
      state: 'Greater London',
      postalCode: 'NW1 8AG',
      country: 'United Kingdom',
    },
    totalInvoiced: 14400,
    totalPaid: 9600,
    outstandingBalance: 4800,
    createdAt: '2025-03-10T11:00:00Z',
  },
  {
    id: 'cust-5',
    businessId: 'biz-solaris-us',
    name: 'Sarah Jenkins',
    companyName: 'Bay Area Biometrics Inc',
    email: 'sjenkins@bayareabio.com',
    phone: '+1 (408) 555-0199',
    taxNumber: 'CA-94-1182740',
    country: 'United States',
    stateProvince: 'California',
    currency: 'USD',
    billingAddress: {
      street: '3200 North First Street',
      city: 'San Jose',
      state: 'CA',
      postalCode: '95134',
      country: 'United States',
    },
    totalInvoiced: 28500,
    totalPaid: 28500,
    outstandingBalance: 0,
    createdAt: '2025-03-15T15:00:00Z',
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    businessId: 'biz-apex-in',
    type: 'SERVICE',
    name: 'Enterprise Cloud Architecture & DevOps Consulting',
    sku: 'SRV-CLOUD-ENT',
    hsnSacCode: '998313', // SAC for IT infrastructure & software consulting
    description: 'Architecture design, Terraform provisioning, Kubernetes cluster orchestration, and 24/7 SRE monitoring.',
    category: 'Consulting',
    unitPrice: 150000,
    costPrice: 45000,
    taxRate: 18,
    unit: 'month',
    status: 'ACTIVE',
    createdAt: '2025-01-15T10:00:00Z',
  },
  {
    id: 'prod-2',
    businessId: 'biz-apex-in',
    type: 'SERVICE',
    name: 'Custom SaaS Full-Stack Web Development',
    sku: 'SRV-DEV-FULL',
    hsnSacCode: '998314', // SAC for software development
    description: 'React, TypeScript, Go, PostgreSQL system engineering with automated CI/CD pipeline deployment.',
    category: 'Engineering',
    unitPrice: 85000,
    costPrice: 28000,
    taxRate: 18,
    unit: 'sprint',
    status: 'ACTIVE',
    createdAt: '2025-01-20T10:00:00Z',
  },
  {
    id: 'prod-3',
    businessId: 'biz-apex-in',
    type: 'PRODUCT',
    name: 'Rackmount High-Density Edge Server Node (1U)',
    sku: 'HW-RACK-1U',
    hsnSacCode: '847150', // HSN code for Automatic data processing machines/servers
    description: 'Dual AMD EPYC 9354, 256GB ECC DDR5, 4x 3.84TB NVMe U.2 Enterprise SSDs with redundant 80 Plus Titanium PSUs.',
    category: 'Hardware',
    unitPrice: 320000,
    costPrice: 240000,
    taxRate: 18,
    unit: 'unit',
    stock: 14,
    status: 'ACTIVE',
    createdAt: '2025-02-05T14:00:00Z',
  },
  {
    id: 'prod-4',
    businessId: 'biz-vantage-uk',
    type: 'SERVICE',
    name: 'Digital Brand Identity & Interactive UI System',
    sku: 'SRV-DES-UK',
    hsnSacCode: '998312',
    description: 'Comprehensive design system, Figma UI kit, typography hierarchy, and accessibility audit.',
    category: 'Design',
    unitPrice: 4000,
    costPrice: 1200,
    taxRate: 20,
    unit: 'project',
    status: 'ACTIVE',
    createdAt: '2025-02-20T11:00:00Z',
  },
  {
    id: 'prod-5',
    businessId: 'biz-solaris-us',
    type: 'SERVICE',
    name: 'High-Availability Database Managed Cluster',
    sku: 'SRV-DB-HA',
    hsnSacCode: '998315',
    description: 'Managed PostgreSQL & Redis cluster with cross-region read replicas and automated backups.',
    category: 'Infrastructure',
    unitPrice: 2500,
    costPrice: 700,
    taxRate: 7.25,
    unit: 'month',
    status: 'ACTIVE',
    createdAt: '2025-03-02T10:00:00Z',
  }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'inv-1044',
    businessId: 'biz-apex-in',
    invoiceNumber: 'AGT-INV-1044',
    customerId: 'cust-1',
    customerName: 'Rohit Sharma (Zenith Logistics)',
    customerEmail: 'rohit.s@zenithlogistics.in',
    customerTaxNumber: '27AAACZ9876E1ZT', // Intra-state Maharashtra (CGST 9% + SGST 9%)
    customerAddress: {
      street: '7th Floor, Express Towers, Nariman Point',
      city: 'Mumbai',
      state: 'Maharashtra (27)',
      postalCode: '400021',
      country: 'India',
    },
    issueDate: '2026-02-01',
    dueDate: '2026-02-16',
    currency: 'INR',
    currencySymbol: '₹',
    items: [
      {
        id: 'item-1',
        description: 'Enterprise Cloud Architecture & DevOps Consulting - Feb 2026 Milestone',
        hsnSacCode: '998313',
        quantity: 2,
        unitPrice: 150000,
        discountPercent: 0,
        taxRate: 18,
        taxAmount: 54000,
        total: 354000,
        lineTotal: 354000,
      },
      {
        id: 'item-2',
        description: 'Custom SaaS Full-Stack Web Development (Sprint 12 & 13)',
        hsnSacCode: '998314',
        quantity: 1,
        unitPrice: 85000,
        discountPercent: 0,
        taxRate: 18,
        taxAmount: 15300,
        total: 100300,
        lineTotal: 100300,
      }
    ],
    subtotal: 385000,
    subTotal: 385000,
    discountTotal: 0,
    discountType: 'PERCENT',
    discountValue: 0,
    shippingFee: 0,
    taxTotal: 69300,
    totalTax: 69300,
    taxBreakdown: [
      { name: 'CGST (Central GST 9%)', rate: 9, amount: 34650 },
      { name: 'SGST (State GST 9%)', rate: 9, amount: 34650 },
    ],
    grandTotal: 454300,
    amountPaid: 454300,
    balanceDue: 0,
    status: 'PAID',
    notes: 'Thank you for your business. Electronic bank receipt confirmed.',
    terms: 'Payment received in full via NEFT on 2026-02-05.',
    paymentDetails: 'HDFC Bank | A/C: 50200012345678 | IFSC: HDFC0000123',
    createdAt: '2026-02-01T10:00:00Z',
    updatedAt: '2026-02-05T14:30:00Z',
  },
  {
    id: 'inv-1045',
    businessId: 'biz-apex-in',
    invoiceNumber: 'AGT-INV-1045',
    customerId: 'cust-2',
    customerName: 'Ananya Deshmukh (CyberSpire Infotech)',
    customerEmail: 'ananya@cyberspire.com',
    customerTaxNumber: '29AABCC4567D1Z2', // Inter-state Karnataka (IGST 18%)
    customerAddress: {
      street: 'Outer Ring Road, Bellandur',
      city: 'Bengaluru',
      state: 'Karnataka (29)',
      postalCode: '560103',
      country: 'India',
    },
    issueDate: '2026-02-10',
    dueDate: '2026-02-25',
    currency: 'INR',
    currencySymbol: '₹',
    items: [
      {
        id: 'item-3',
        description: 'Rackmount High-Density Edge Server Node (1U) Enterprise Configuration',
        hsnSacCode: '847150',
        quantity: 1,
        unitPrice: 320000,
        discountPercent: 5,
        taxRate: 18,
        taxAmount: 54720,
        total: 358720,
        lineTotal: 358720,
      }
    ],
    subtotal: 320000,
    subTotal: 320000,
    discountTotal: 16000,
    discountType: 'PERCENT',
    discountValue: 5,
    shippingFee: 2500,
    taxTotal: 54720,
    totalTax: 54720,
    taxBreakdown: [
      { name: 'IGST (Integrated GST 18%)', rate: 18, amount: 54720 },
    ],
    grandTotal: 361220,
    amountPaid: 200000,
    balanceDue: 161220,
    status: 'PARTIALLY_PAID',
    notes: '50% advance received. Balance due upon physical hardware rack mounting.',
    terms: 'Hardware warranty 3 years onsite 24/7.',
    paymentDetails: 'HDFC Bank | A/C: 50200012345678 | IFSC: HDFC0000123',
    createdAt: '2026-02-10T12:00:00Z',
    updatedAt: '2026-02-12T11:00:00Z',
  },
  {
    id: 'inv-1046',
    businessId: 'biz-apex-in',
    invoiceNumber: 'AGT-INV-1046',
    customerId: 'cust-3',
    customerName: 'David Miller (Pacific Rim Ventures)',
    customerEmail: 'david@pacificrim.sg',
    customerTaxNumber: 'M90372819X', // Export of services (Zero-rated 0% with LUT)
    customerAddress: {
      street: '10 Marina Boulevard, MBFC',
      city: 'Singapore',
      state: 'Central',
      postalCode: '018983',
      country: 'Singapore',
    },
    issueDate: '2026-02-18',
    dueDate: '2026-03-05',
    currency: 'INR',
    currencySymbol: '₹',
    items: [
      {
        id: 'item-4',
        description: 'Cross-Border Fintech API Architecture & High-Frequency Engine',
        hsnSacCode: '998313',
        quantity: 1,
        unitPrice: 420000,
        discountPercent: 0,
        taxRate: 0, // Export zero rated
        taxAmount: 0,
        total: 420000,
        lineTotal: 420000,
      }
    ],
    subtotal: 420000,
    subTotal: 420000,
    discountTotal: 0,
    discountType: 'PERCENT',
    discountValue: 0,
    shippingFee: 0,
    taxTotal: 0,
    totalTax: 0,
    taxBreakdown: [
      { name: 'Export of Service (Zero-Rated under Letter of Undertaking / LUT)', rate: 0, amount: 0 },
    ],
    grandTotal: 420000,
    amountPaid: 0,
    balanceDue: 420000,
    status: 'SENT',
    notes: 'Export of services supplied under LUT ARN: AD270225001928K without payment of IGST.',
    terms: 'Wire transfer in INR or equivalent USD via Swift within 15 days.',
    paymentDetails: 'HDFC Bank Mumbai | Swift: HDFCINBB',
    createdAt: '2026-02-18T15:00:00Z',
    updatedAt: '2026-02-18T15:00:00Z',
  }
];

export const INITIAL_EXPENSES: Expense[] = [
  {
    id: 'exp-1',
    businessId: 'biz-apex-in',
    date: '2026-02-02',
    vendor: 'Amazon Web Services India Pvt Ltd',
    category: 'Software & Subscriptions',
    description: 'EC2, RDS Postgres, and CloudFront CDN infrastructure hosting - Jan 2026',
    amount: 68500,
    currency: 'INR',
    taxRate: 18,
    taxPaid: 10449, // Input Tax Credit (ITC) eligible
    isTaxDeductible: true,
    paymentMethod: 'Corporate Credit Card',
    receiptName: 'aws-invoice-in-2026-01.pdf',
    notes: 'Eligible for 100% GSTR-2B Input Tax Credit (ITC) offset against output liability.',
    createdAt: '2026-02-02T10:00:00Z',
  },
  {
    id: 'exp-2',
    businessId: 'biz-apex-in',
    date: '2026-02-07',
    vendor: 'Croma Retail Electronics Mumbai',
    category: 'Equipment & Hardware',
    description: 'Dell UltraSharp 32-inch 4K USB-C Hub Monitors (x3) for Engineering team',
    amount: 142000,
    currency: 'INR',
    taxRate: 18,
    taxPaid: 21661,
    isTaxDeductible: true,
    paymentMethod: 'Bank Transfer (NEFT)',
    receiptName: 'croma-tax-invoice-4091.pdf',
    notes: 'Capital Goods GST ITC claimed.',
    createdAt: '2026-02-07T16:00:00Z',
  },
  {
    id: 'exp-3',
    businessId: 'biz-apex-in',
    date: '2026-02-12',
    vendor: 'WeWork India Management',
    category: 'Office Supplies',
    description: 'Private 12-Seat Dedicated Office Suite Rent & High-Speed Leased Line',
    amount: 95000,
    currency: 'INR',
    taxRate: 18,
    taxPaid: 14491,
    isTaxDeductible: true,
    paymentMethod: 'Direct Debit',
    receiptName: 'wework-monthly-bill-0226.pdf',
    notes: 'Commercial rent SAC 997212 with valid GSTIN.',
    createdAt: '2026-02-12T09:00:00Z',
  },
  {
    id: 'exp-4',
    businessId: 'biz-apex-in',
    date: '2026-02-15',
    vendor: 'MakeMyTrip Corporate Travel',
    category: 'Travel & Meals',
    description: 'Domestic Flight tickets Mumbai to Bengaluru for client architectural onboarding',
    amount: 18400,
    currency: 'INR',
    taxRate: 5,
    taxPaid: 876,
    isTaxDeductible: true,
    paymentMethod: 'Corporate Credit Card',
    receiptName: 'air-india-boarding-0215.pdf',
    notes: 'Economy domestic air travel 5% GST.',
    createdAt: '2026-02-15T18:00:00Z',
  }
];

export const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 'pay-1',
    businessId: 'biz-apex-in',
    invoiceId: 'inv-1044',
    invoiceNumber: 'AGT-INV-1044',
    customerName: 'Rohit Sharma (Zenith Logistics)',
    amount: 454300,
    currency: 'INR',
    paymentDate: '2026-02-05',
    paymentMethod: 'BANK_TRANSFER',
    referenceNumber: 'NEFT-HDFC-99201948',
    notes: 'Full payment received. Invoice marked as PAID.',
    createdAt: '2026-02-05T14:30:00Z',
  },
  {
    id: 'pay-2',
    businessId: 'biz-apex-in',
    invoiceId: 'inv-1045',
    invoiceNumber: 'AGT-INV-1045',
    customerName: 'Ananya Deshmukh (CyberSpire Infotech)',
    amount: 200000,
    currency: 'INR',
    paymentDate: '2026-02-12',
    paymentMethod: 'BANK_TRANSFER',
    referenceNumber: 'RTGS-ICICI-00192837',
    notes: '50% advance tranche received. Balance outstanding ₹1,61,220.',
    createdAt: '2026-02-12T11:00:00Z',
  }
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'team-1',
    businessId: 'biz-apex-in',
    name: 'Jamal Firodatti',
    email: 'jamalfirodatti@gmail.com',
    role: 'OWNER',
    status: 'ACTIVE',
    addedAt: '2025-01-10T10:00:00Z',
  },
  {
    id: 'team-2',
    businessId: 'biz-apex-in',
    name: 'Pooja Kulkarni, CA',
    email: 'pooja.ca@apexglobal.tech',
    role: 'ACCOUNTANT',
    status: 'ACTIVE',
    addedAt: '2025-01-15T12:00:00Z',
  },
  {
    id: 'team-3',
    businessId: 'biz-apex-in',
    name: 'Vikram Mehta',
    email: 'vikram.m@apexglobal.tech',
    role: 'ADMIN',
    status: 'ACTIVE',
    addedAt: '2025-02-01T09:00:00Z',
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    businessId: 'biz-apex-in',
    userId: 'team-1',
    userName: 'Jamal Firodatti',
    action: 'Created Invoice',
    entity: 'Invoice',
    entityId: 'AGT-INV-1046',
    timestamp: '2026-02-18T15:00:00Z',
    details: 'Created zero-rated export invoice for Pacific Rim Ventures (Singapore) ₹420,000.',
  },
  {
    id: 'log-2',
    businessId: 'biz-apex-in',
    userId: 'team-2',
    userName: 'Pooja Kulkarni, CA',
    action: 'Recorded Payment',
    entity: 'Payment',
    entityId: 'pay-2',
    timestamp: '2026-02-12T11:00:00Z',
    details: 'Recorded ₹200,000 RTGS advance payment for AGT-INV-1045.',
  },
  {
    id: 'log-3',
    businessId: 'biz-apex-in',
    userId: 'team-1',
    userName: 'Jamal Firodatti',
    action: 'Added Business Expense',
    entity: 'Expense',
    entityId: 'exp-2',
    timestamp: '2026-02-07T16:00:00Z',
    details: 'Added hardware monitor expense ₹142,000 with ₹21,661 ITC tax claim.',
  },
  {
    id: 'log-4',
    businessId: 'biz-apex-in',
    userId: 'team-1',
    userName: 'Jamal Firodatti',
    action: 'User Login',
    entity: 'Session',
    entityId: 'sess-current',
    timestamp: '2026-02-21T04:10:00Z',
    details: 'Authenticated from IP 192.168.1.1 with 2FA token verified.',
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  // --- GST CATEGORY ---
  {
    id: 'post-1',
    slug: 'what-is-gst-comprehensive-guide',
    title: 'What Is GST? A Comprehensive Global & Country-by-Country Breakdown',
    excerpt: 'Explore how Goods and Services Tax (GST) functions across India, Australia, Canada, Singapore, and New Zealand, including dual vs single models and input tax credits.',
    category: 'GST',
    author: 'Elena Vance, Global Tax Analyst',
    authorRole: 'Senior Indirect Tax Specialist',
    publishDate: '2026-02-10',
    readTime: '6 min read',
    tags: ['GST', 'Indirect Tax', 'Input Tax Credit', 'Global Business'],
    featured: true,
    content: `### What Is Goods and Services Tax (GST)?

**Goods and Services Tax (GST)** is a multi-stage, destination-based comprehensive indirect consumption tax levied on the manufacture, sale, and consumption of goods as well as services across a national or provincial economy.

Unlike old cascading sales taxes where taxes were charged upon taxes at each stage of the distribution chain, modern GST operates under the **Value-Added principle**. Every business in the supply chain collects tax on its output sales but receives an **Input Tax Credit (ITC)** for the taxes it paid on raw materials, operational software, logistics, and capital equipment.

---

### Dual GST vs Single Centralized GST Models

Global tax jurisdictions implement GST under two primary architectural formats:

1. **Dual GST Model (e.g., India, Canada)**:
   - Central/Federal Government and State/Provincial Governments simultaneously levy taxes on a single taxable transaction.
   - In India, an intra-state supply triggers **CGST (Central GST)** + **SGST (State GST)** split 50/50. Inter-state transactions trigger **IGST (Integrated GST)**.
   - In Canada, the federal 5% GST is paired with provincial sales tax (PST) or blended into a single Harmonized Sales Tax (**HST** 13%-15%).

2. **Unified Single GST Model (e.g., Australia, Singapore, New Zealand)**:
   - A single national rate is collected centrally and distributed back to territories.
   - Australia: 10% standard rate on most taxable supplies.
   - Singapore: 9% broad-based rate with minimal zero-rating.
   - New Zealand: 15% with virtually zero exemptions for maximum efficiency.

---

### The Input Tax Credit (ITC) Mechanism Explained

To understand why GST prevents cascading tax burdens, consider this manufacturing example:

| Supply Stage | Purchase Cost | Value Added | Selling Price | GST Rate (18%) | Output Tax Collected | Input Tax Credit (ITC) | Net Tax Paid to Authority |
|---|---|---|---|---|---|---|---|
| **Raw Material Supplier** | ₹0 | ₹1,000 | ₹1,000 | 18% | ₹180 | ₹0 | **₹180** |
| **Manufacturer** | ₹1,000 | ₹1,500 | ₹2,500 | 18% | ₹450 | ₹180 | **₹270** |
| **Retailer / Dealer** | ₹2,500 | ₹1,000 | ₹3,500 | 18% | ₹630 | ₹450 | **₹180** |
| **Final Consumer** | ₹3,500 | — | ₹3,500 | 18% | ₹630 | None | **Total Tax: ₹630** |

Notice that the total tax received by the government equals exactly **18% of the final retail price (₹3,500 × 18% = ₹630)**, while businesses only paid tax on the net value they added!
`,
  },
  {
    id: 'post-2',
    slug: 'mastering-hsn-sac-codes-gst',
    title: 'Mastering HSN & SAC Codes: Statutory Classification & Rate Determination in GST',
    excerpt: 'A complete breakdown of Harmonized System of Nomenclature (HSN) and Services Accounting Codes (SAC) for accurate statutory GST invoice filing and tax rate determination.',
    category: 'GST',
    author: 'Rajesh Varma, Chartered Accountant',
    authorRole: 'GST Statutory Auditor',
    publishDate: '2026-02-08',
    readTime: '5 min read',
    tags: ['GST', 'HSN Code', 'SAC Code', 'Invoice Compliance'],
    featured: false,
    content: `### What Are HSN and SAC Codes?

In global tax administration and statutory GST filing, items cannot be listed under arbitrary names. Tax authorities require standardized numerical classification codes to enforce precise tax rates and perform automated cross-verification:

1. **HSN (Harmonized System of Nomenclature)**: An international 6-to-8 digit classification system developed by the World Customs Organization (WCO) for physical commodities and manufactured products.
2. **SAC (Services Accounting Code)**: A standardized classification system created specifically for service categories (e.g., software development, consulting, freight transport).

---

### Digit Structure & Threshold Mandates

Under GST regulations, the number of HSN/SAC digits required on a tax invoice depends on annual turnover:

| Annual Aggregate Turnover (AATO) | Mandatory HSN/SAC Digits for B2B Invoices | Mandatory Digits for B2C Invoices |
|---|---|---|
| **Up to ₹5 Crore ($600,000)** | 4-Digit HSN Code | Optional (Recommended 4-Digit) |
| **Above ₹5 Crore ($600,000)** | 6-Digit HSN Code | 6-Digit HSN Code |
| **Chemicals & High-Risk Goods** | 8-Digit HSN Code | 8-Digit HSN Code |

---

### Common SAC Codes for IT & Professional Services

- **SAC 998313**: Information technology (IT) infrastructure management & cloud consulting.
- **SAC 998314**: Custom software analysis, design, programming, and web development.
- **SAC 998311**: Management consulting and business strategy advisory.
- **SAC 998312**: Design services, UI/UX architecture, and brand identity systems.
`,
  },

  // --- VAT CATEGORY ---
  {
    id: 'post-3',
    slug: 'vat-compliance-uk-eu-guide',
    title: 'UK & EU VAT Compliance Blueprint: MOSS, One-Stop-Shop (OSS) & Cross-Border Digital Services',
    excerpt: 'Master European Union Value Added Tax (VAT) compliance, non-resident vendor registration, One-Stop-Shop (OSS) threshold rules, and UK HMRC Making Tax Digital mandates.',
    category: 'VAT',
    author: 'Marcus Sterling, CPA',
    authorRole: 'International Tax Lead',
    publishDate: '2026-02-05',
    readTime: '7 min read',
    tags: ['VAT', 'EU OSS', 'UK HMRC', 'Digital Services'],
    featured: false,
    content: `### Cross-Border VAT for Digital Services & SaaS Businesses

If your business sells digital products, software-as-a-service (SaaS), e-books, or online courses to consumers (B2C) residing in the European Union or United Kingdom, **you are legally required to collect local VAT from the buyer's home country**.

---

### The One-Stop-Shop (OSS) Scheme Explained

Prior to July 2021, a non-resident software seller had to register for VAT in every individual EU member state where it had customers (e.g., France, Germany, Spain, Italy).

Under the **EU One-Stop-Shop (OSS)** framework:
- Foreign businesses can register for the **Non-Union OSS scheme** in a single EU member state (such as Ireland or Netherlands).
- The seller files a single consolidated quarterly OSS VAT return detailing sales and VAT collected across all 27 EU countries.
- The tax revenue authority automatically routes the collected tax to the respective destination member states.

---

### UK HMRC Making Tax Digital (MTD) Mandate

In the United Kingdom, HMRC requires all VAT-registered businesses to follow **Making Tax Digital (MTD)** standards:
1. Maintain digital accounting records using MTD-compliant software.
2. Submit quarterly VAT returns directly to HMRC via an API connection.
3. Maintain unbroken digital links between sales ledgers and statutory tax calculations.
`,
  },
  {
    id: 'post-4',
    slug: 'difference-between-gst-and-vat',
    title: 'GST vs. VAT: Key Differences, Structural Similarities, and Regional Applications',
    excerpt: 'While GST and VAT share the same underlying value-added tax foundation, their jurisdictional scope, rate tiers, exemptions, and compliance rules differ significantly.',
    category: 'VAT',
    author: 'Marcus Sterling, CPA',
    authorRole: 'International Accounting Lead',
    publishDate: '2026-02-04',
    readTime: '5 min read',
    tags: ['VAT', 'GST', 'Cross-Border', 'Tax Comparison'],
    featured: false,
    content: `### Is GST Just Another Name for VAT?

At their mathematical core, **VAT (Value Added Tax)** and **GST (Goods and Services Tax)** are both destination-based, multi-stage consumption taxes. Both systems grant input tax deductions to registered businesses and ultimately burden the final end consumer.

However, international tax systems use distinct structural terminology and operational rules:

---

### Key Comparison Matrix

| Dimension | Value Added Tax (VAT) | Goods and Services Tax (GST) |
|---|---|---|
| **Primary Jurisdictions** | European Union (UK, Germany, France, Netherlands), UAE, Saudi Arabia, Switzerland | India, Australia, Canada, Singapore, New Zealand, Malaysia |
| **Rate Structure** | Often 2 to 4 tiers (Standard, Reduced, Super-Reduced, Zero) | Slabs or single flat broad rate (e.g., India 5/12/18/28%, NZ flat 15%) |
| **Goods vs Services** | Historically evolved from separate goods turnover taxes | Designed from inception to treat goods and services uniformly |
| **Inter-State / Federal Splits** | Common market cross-border rules (e.g., EU reverse charge) | Dual split mechanisms (CGST + SGST vs IGST in India) |
| **Digital Services Mandate** | MOSS / OSS (One Stop Shop) in EU; Non-resident digital VAT | Overseas Vendor Registration (OVR in Singapore, ATO offshore GST) |
`,
  },

  // --- SALES TAX CATEGORY ---
  {
    id: 'post-5',
    slug: 'us-sales-tax-nexus-and-rules-guide',
    title: 'US Sales Tax & Economic Nexus: A Survival Guide for International & Domestic Sellers',
    excerpt: 'Understand how state and local sales taxes work in the United States, how Wayfair economic nexus thresholds are triggered, and how to stay compliant.',
    category: 'Sales Tax',
    author: 'Rachel Campbell, US Tax Compliance Counsel',
    authorRole: 'State & Local Tax (SALT) Specialist',
    publishDate: '2026-01-18',
    readTime: '7 min read',
    tags: ['Sales Tax', 'USA', 'Economic Nexus', 'E-Commerce'],
    featured: false,
    content: `### Why US Sales Tax Differs from Every Other Country

Unlike almost every other industrialized nation, the United States **does not have a national federal VAT or GST**. Instead:
- 45 individual states plus the District of Columbia enforce their own sales tax codes.
- 5 states have **no statewide sales tax** (Alaska, Delaware, Montana, New Hampshire, Oregon — often remembered as the "NOMAD" states).
- Over **11,000 local taxing jurisdictions** (counties, cities, transit authorities, school districts) can levy supplemental local surtaxes.

---

### Physical Nexus vs. Economic Nexus (The Wayfair Ruling)

Historically, under *Quill Corp. v. North Dakota (1992)*, a state could only force a business to collect sales tax if the business had a **physical presence** (office, warehouse, employees) in that state.

In 2018, the US Supreme Court issued the landmark **South Dakota v. Wayfair, Inc.** decision:
- States are legally empowered to enforce sales tax collection on remote and out-of-state sellers once they surpass an **Economic Nexus Threshold**.
- The most standard threshold across states is **$100,000 in gross sales** or **200 distinct transactions** delivered into the state during the current or preceding calendar year.

---

### Origin-Based vs. Destination-Based Sourcing

When determining the exact sales tax rate to charge on an intrastate shipment:
- **Destination-Based States (Majority)**: Tax rate is determined by the **buyer's shipping delivery address**. If your warehouse is in Austin, TX, but you ship to Dallas, you charge the Dallas combined rate.
- **Origin-Based States (Minority, e.g., Texas, Ohio, Pennsylvania, Illinois)**: Tax rate is determined by the **seller's business location** where the order is fulfilled.
`,
  },
  {
    id: 'post-6',
    slug: 'marketplace-facilitator-sales-tax-guide',
    title: 'Marketplace Facilitator Laws & Sales Tax Collection for Amazon, Etsy & Shopify Sellers',
    excerpt: 'How platform sales tax collection rules shift tax liabilities from third-party sellers to marketplace facilitators across US state jurisdictions.',
    category: 'Sales Tax',
    author: 'Rachel Campbell, US Tax Compliance Counsel',
    authorRole: 'State & Local Tax (SALT) Specialist',
    publishDate: '2026-01-14',
    readTime: '5 min read',
    tags: ['Sales Tax', 'E-Commerce', 'Marketplace', 'Shopify'],
    featured: false,
    content: `### What Is a Marketplace Facilitator Law?

A **Marketplace Facilitator** is any business that operates a platform where third-party sellers advertise and sell products or services (e.g., Amazon, Etsy, eBay, Walmart Marketplace).

Under **Marketplace Facilitator Laws** enacted across virtually all US states:
1. The platform operator is legally required to calculate, collect, and remit sales tax on all transactions facilitated through its platform.
2. The individual third-party seller is relieved of liability for collecting sales tax on those platform sales.

---

### Direct Sales vs Platform Sales Accounting

If a business sells through both its own independent e-commerce website (e.g. Shopify store) and a marketplace (e.g. Amazon):

| Sales Channel | Sales Tax Collection Responsibility | Statutory Reporting Obligation |
|---|---|---|
| **Marketplace (Amazon/Etsy)** | Collected & remitted automatically by Marketplace Facilitator | Report as exempt/facilitator gross sales on state return |
| **Direct Store (Shopify/Custom)** | Seller must collect tax if economic/physical nexus exists | Seller must remit tax directly to State Revenue Dept |
`,
  },

  // --- INVOICING CATEGORY ---
  {
    id: 'post-7',
    slug: 'how-to-create-compliant-tax-invoice',
    title: 'How to Create a Legally Compliant Tax Invoice for Global B2B Customers',
    excerpt: 'A checklist of mandatory fields, sequential numbering rules, tax breakdown columns, and payment terms required for enforceable international tax invoices.',
    category: 'Invoicing',
    author: 'Elena Vance, Global Tax Analyst',
    authorRole: 'Senior Indirect Tax Specialist',
    publishDate: '2026-01-10',
    readTime: '5 min read',
    tags: ['Invoicing', 'Compliance', 'Best Practices', 'B2B'],
    featured: false,
    content: `### What Converts a Standard Bill into a Valid Tax Invoice?

In B2B commerce, a regular commercial receipt or quote is insufficient for your corporate client to claim tax deductions or input credits with their national tax authority.

To be legally recognized as a **Tax Invoice**, the document must satisfy statutory requirements established by tax regulations such as HMRC in the UK, GSTN in India, CRA in Canada, and the FTA in the UAE.

---

### The Universal 10-Point Tax Invoice Checklist

1. **Explicit Title**: Must clearly display the words **"Tax Invoice"** prominently at the top.
2. **Unique Sequential Numbering**: Must follow a consecutive, non-repeating alphanumeric series (e.g., \`INV-2026-001\`, \`AGT-INV-1045\`).
3. **Issue Date & Due Date**: Date when the tax point occurred and when payment is legally due.
4. **Supplier Identity & Tax ID**: Full legal entity name, registered office address, and statutory Tax Number (GSTIN, VAT ID, TRN, EIN).
5. **Customer Details**: Buyer legal name, billing address, shipping address, and buyer's Tax ID (mandatory for B2B input tax claims).
6. **Detailed Line Item Descriptions**: Specific description of goods/services, units of measure, and classification codes (**HSN codes for goods, SAC codes for services**).
7. **Unit Price & Quantity**: Explicit rate per unit before discounts and taxes.
8. **Itemized Tax Breakdown**: Rate percentage and exact monetary tax calculated per line item (split CGST/SGST/IGST or state/local components where applicable).
9. **Total Figures**: Clear line for Subtotal (Net), Total Discounts, Total Shipping, Total Tax Charged, and Grand Total Payable.
10. **Payment Instructions & Terms**: Bank IBAN/IFSC/ACH details, Swift code, payment due period, and late penalty terms.
`,
  },
  {
    id: 'post-8',
    slug: 'multi-currency-invoicing-exchange-rates',
    title: 'Multi-Currency Tax Invoicing: Exchange Rate Fixation & Statutory Conversion Mandates',
    excerpt: 'How to handle foreign currency invoices, statutory exchange rate dates, FX gain/loss tax reporting, and multi-currency billing compliance.',
    category: 'Invoicing',
    author: 'Elena Vance, Global Tax Analyst',
    authorRole: 'Senior Indirect Tax Specialist',
    publishDate: '2026-01-08',
    readTime: '6 min read',
    tags: ['Invoicing', 'Multi-Currency', 'FX Rate', 'Cross-Border'],
    featured: false,
    content: `### Rules for Invoicing International Clients in Foreign Currency

When issuing tax invoices to international clients, businesses frequently quote prices in foreign benchmark currencies such as USD, EUR, GBP, or AED.

However, national tax authorities require tax liabilities to be declared in **domestic currency** on official tax returns.

---

### Mandatory Statutory FX Conversion Rules

1. **Benchmark Reference Rate**: Tax invoices issued in foreign currency must display the equivalent tax amount converted into domestic currency using an approved official exchange rate (e.g. Central Bank rate or Customs exchange rate).
2. **Tax Point Date Fixation**: The exchange rate applied must be fixed as of the **Tax Point Date** (invoice date or payment receipt date, whichever occurs earlier).
3. **Dual Currency Display**: Display both foreign currency line totals and domestic currency tax liability explicitly on the face of the PDF invoice.
`,
  },

  // --- COMPLIANCE CATEGORY ---
  {
    id: 'post-9',
    slug: 'einvoicing-b2b-compliance-checklist',
    title: 'Global E-Invoicing & Statutory Compliance Checklist for Enterprise SaaS & B2B',
    excerpt: 'A comprehensive compliance blueprint detailing Invoice Registration Portals (IRP), cryptographic QR codes, PEPPOL access points, and real-time CTC clearance models.',
    category: 'Compliance',
    author: 'Siddharth Rao, Quantitative Tax Engineer',
    authorRole: 'Fintech Systems Architect',
    publishDate: '2026-01-28',
    readTime: '6 min read',
    tags: ['Compliance', 'E-Invoicing', 'PEPPOL', 'IRP Portal'],
    featured: false,
    content: `### What Is Continuous Transaction Control (CTC) E-Invoicing?

Tax authorities globally are transitioning away from post-audit return verification to **Continuous Transaction Control (CTC) real-time e-invoicing**.

Under a CTC model, a B2B invoice is not legally valid until it is submitted electronically to a government **Invoice Registration Portal (IRP)** or clearance node, where it receives:
1. **Invoice Reference Number (IRN)**: A unique 64-character cryptographic hash generated by the portal.
2. **Signed Digital QR Code**: Containing key invoice payload parameters verified by government private keys.

---

### Global E-Invoicing Standards Overview

| Country / Region | Framework / Protocol | Mandatory Architecture | Target Business Threshold |
|---|---|---|---|
| **India** | GSTN IRP Portal (e-Invoice) | Real-time IRN generation & QR Code | Businesses with AATO > ₹5 Crore |
| **European Union** | PEPPOL BIS Billing 3.0 | Decentralized 4-corner network model | EU Directive 2014/55/EU for B2G/B2B |
| **Saudi Arabia** | ZATCA Fatoora (Phase 2) | XML/UBL 2.1 signed with cryptographic stamp | Mandated for all VAT registered entities |
| **France & Italy** | SdI / PDP Partner Platforms | Centralized clearance portal | 100% mandatory B2B electronic invoicing |
`,
  },
  {
    id: 'post-10',
    slug: 'reverse-charge-mechanism-guide',
    title: 'Reverse Charge Mechanism (RCM) & Self-Invoicing Architecture Masterclass',
    excerpt: 'Deep dive into cross-border B2B digital service imports, self-invoicing requirements, and buyer-assumed statutory output tax accounting.',
    category: 'Compliance',
    author: 'Siddharth Rao, Quantitative Tax Engineer',
    authorRole: 'Fintech Systems Architect',
    publishDate: '2026-01-22',
    readTime: '6 min read',
    tags: ['Compliance', 'RCM', 'Self-Invoicing', 'Cross-Border'],
    featured: false,
    content: `### How the Reverse Charge Mechanism Works

Under standard tax rules, the seller collects tax from the buyer and remits it to the government.

Under the **Reverse Charge Mechanism (RCM)**, the statutory obligation to pay tax flips 180 degrees:
- The **buyer** becomes legally responsible for calculating and remitting output tax directly to the revenue department.
- If the buyer is a registered business, it can simultaneously claim an **Input Tax Credit (ITC)** for the same transaction on the same return, resulting in a net cash flow impact of zero.

---

### Mandatory Self-Invoicing Rules under RCM

When purchasing taxable goods or services from an unregistered vendor or an overseas supplier under RCM:
1. The buyer must issue a **Self-Invoice** (Payment Voucher) documenting the transaction.
2. Declare output tax liability under RCM in Table 3.1(d) of GSTR-3B or box 1 of the VAT return.
3. Claim corresponding input tax credit in the same tax filing period.
`,
  },
  {
    id: 'post-11',
    slug: 'how-reverse-tax-calculation-works',
    title: 'How Reverse Tax Calculation Works: Extracting Net Price and Tax from Gross',
    excerpt: 'Master the mathematical formula to calculate pre-tax base prices from gross tax-inclusive totals across standard and complex percentage rates.',
    category: 'Compliance',
    author: 'Siddharth Rao, Quantitative Tax Engineer',
    authorRole: 'Fintech Systems Architect',
    publishDate: '2026-01-25',
    readTime: '4 min read',
    tags: ['Calculators', 'Formulas', 'Reverse Tax', 'Accounting'],
    featured: false,
    content: `### Why Reverse Tax Calculation Is Critical in Business

Often in retail, consumer e-commerce, hospitality, and fuel, prices are displayed to customers as **Tax-Inclusive (Gross)**. However, when entering the transaction into your accounting books or filing statutory tax returns, you must legally split the gross amount into:
1. **Net Revenue (Base Price)**
2. **Tax Collected Liability**

A common mistake made by new business owners is simply multiplying the gross amount by the tax rate (e.g., taking 18% of ₹1,180 to get ₹212.40). **This is mathematically incorrect!**

---

### The Exact Reverse Tax Mathematical Formula

Let $G$ be the Gross Total (Tax Inclusive), $N$ be the Net Amount (Base Price), $R$ be the Tax Rate Percentage (e.g. 18 for 18%), and $T$ be the Tax Amount.

Since:
$G = N + N \\times (R / 100) = N \\times (1 + R / 100)$

Therefore:
**Net Base Amount Formula:** $N = G / (1 + R / 100)$

**Tax Amount Formula:** $T = G - N$

---

### Worked Real-World Examples

#### Example 1: 18% GST on a Gross Total of ₹1,180
1. Rate $R = 18$
2. Multiplier = $1 + (18 / 100) = 1.18$
3. Net Base Amount $N = ₹1,180 / 1.18 =$ **₹1,000.00**
4. Tax Amount $T = ₹1,180 - ₹1,000 =$ **₹180.00**
5. Dual split: Central CGST (9%) = ₹90, State SGST (9%) = ₹90.

#### Example 2: 20% UK VAT on a Gross Total of £600
1. Rate $R = 20$
2. Multiplier = $1.20$
3. Net Base Amount $N = £600 / 1.20 =$ **£500.00**
4. VAT Amount $T = £600 - £500 =$ **£100.00**
`,
  }
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'What is the main difference between GST and VAT?',
    answer: 'Both GST (Goods and Services Tax) and VAT (Value Added Tax) are multi-stage destination-based consumption taxes where businesses collect tax on sales and claim credits for tax paid on business purchases (Input Tax Credit). GST was specifically designed to unify both goods and services under an identical framework, whereas VAT in some jurisdictions evolved from goods-specific turnover taxes. In practice today, both systems share the same mathematical value-added logic.'
  },
  {
    id: 'faq-2',
    category: 'GST',
    question: 'How do CGST, SGST, and IGST work in India?',
    answer: 'India uses a dual GST model. For an intra-state transaction (where seller and buyer are in the same state), Central GST (CGST) and State GST (SGST) are split equally (e.g., an 18% rate becomes 9% CGST + 9% SGST). For an inter-state transaction (seller and buyer in different states) or an import, Integrated GST (IGST) is charged at the full 18% rate.'
  },
  {
    id: 'faq-3',
    category: 'Calculators',
    question: 'What is the difference between tax-inclusive and tax-exclusive pricing?',
    answer: 'Tax-exclusive pricing means the displayed price is the base amount, and tax is added on top (e.g., $100 + 10% tax = $110 total). Tax-inclusive pricing means the displayed total already includes the tax amount (e.g., a $110 gross item includes $100 base price and $10 tax). Our calculators allow you to switch instantly between both modes.'
  },
  {
    id: 'faq-4',
    category: 'Calculators',
    question: 'How do I calculate reverse tax?',
    answer: 'To extract the base price from a tax-inclusive total, divide the gross amount by (1 + Tax Rate / 100). For example, with an 18% rate, divide the gross price by 1.18 to find the net base price. Subtract the net price from the gross price to determine the exact tax amount.'
  },
  {
    id: 'faq-5',
    category: 'Sales Tax',
    question: 'Why doesn’t the United States have a national GST or VAT?',
    answer: 'The US Constitution reserves general sales taxation powers to state governments. 45 states plus Washington D.C. operate distinct State and Local Sales and Use Taxes, with combined rates depending on the buyer delivery county and city. There is no single federal consumption tax in the USA.'
  },
  {
    id: 'faq-6',
    category: 'Invoicing',
    question: 'What are HSN and SAC codes on an invoice?',
    answer: 'HSN (Harmonized System of Nomenclature) is an international 6-to-8 digit classification code for physical goods. SAC (Services Accounting Code) is the standardized classification code for services. Tax authorities use these codes to determine the precise statutory tax rate and ensure automated reporting compliance.'
  },
  {
    id: 'faq-7',
    category: 'Compliance',
    question: 'Does AITemplate.in guarantee legal compliance with all tax authorities?',
    answer: 'AITemplate.in provides calculation engines, invoice templates, and financial reporting tools for informational, estimation, and internal business management purposes. While our tax rules reflect official statutory rates, tax laws and filing thresholds frequently change. Users should verify complex local filings with a certified tax professional or the relevant tax authority.',
  }
];

export const INITIAL_SUPPORT_TICKETS: SupportTicket[] = [
  {
    id: 'tkt-101',
    ticketNumber: 'TKT-2026-101',
    userName: 'Rohit Sharma',
    userEmail: 'rohit.s@zenithlogistics.in',
    subject: 'Question on HSN code auto-population for logistics packaging',
    message: 'We are expanding into multi-state freight and need to confirm if SAC 996511 applies to containerized road transport with 5% GST without ITC or 12% with ITC.',
    category: 'Tax Question',
    status: 'OPEN',
    priority: 'MEDIUM',
    createdAt: '2026-02-19T09:30:00Z',
    updatedAt: '2026-02-19T09:30:00Z',
  },
  {
    id: 'tkt-102',
    ticketNumber: 'TKT-2026-102',
    userName: 'Oliver Wright',
    userEmail: 'oliver@camdencreative.co.uk',
    subject: 'Request to add UK Making Tax Digital (MTD) VAT bridging export format',
    message: 'Can we export quarterly VAT summaries directly into CSV formatted for HMRC MTD bridging software?',
    category: 'Feature Request',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    createdAt: '2026-02-16T14:15:00Z',
    updatedAt: '2026-02-17T10:00:00Z',
  }
];
