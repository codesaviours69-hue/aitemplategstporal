import { TaxRule, CountryTaxInfo, TaxBreakdown, TaxComponent } from '../types';

export const COUNTRY_TAX_CONFIGS: Record<string, CountryTaxInfo> = {
  IN: {
    code: 'IN',
    name: 'India',
    flag: '🇮🇳',
    currency: 'INR',
    currencySymbol: '₹',
    taxSystem: 'GST',
    taxName: 'Goods and Services Tax (GST)',
    standardRate: 18,
    reducedRates: [0, 5, 12, 28],
    rates: [0, 5, 12, 18, 28],
    taxAuthority: 'Goods and Services Tax Network (GSTN) / CBIC',
    authorityUrl: 'https://www.gst.gov.in',
    registrationThreshold: '₹40 Lakhs (Goods), ₹20 Lakhs (Services)',
    filingPeriod: 'Monthly (GSTR-1, GSTR-3B) or Quarterly (QRMP)',
    description: 'India uses a dual GST model where both Central and State governments simultaneously levy tax on taxable supplies of goods and services.',
    rulesOverview: [
      'Intra-State supply: CGST (50% of total rate) + SGST (50% of total rate) are charged.',
      'Inter-State supply or Import: IGST (100% of total rate) is charged.',
      'Union Territories without legislature levy UTGST instead of SGST.',
      'Four main GST rate slabs: 5%, 12%, 18%, and 28% (plus special rates of 0%, 0.25%, 3%).',
      'Mandatory HSN codes on invoices for goods and SAC codes for services.'
    ],
    exemptions: [
      'Unprocessed agricultural produce, fresh fruits and vegetables',
      'Basic healthcare and diagnostic services',
      'Primary, secondary, and higher university education',
      'Residential dwelling rentals for non-commercial residential use'
    ],
    invoiceRequirements: [
      'Supplier GSTIN, Legal Name, and Registered Address',
      'Consecutive unique invoice series number',
      'Recipient Name, Address, and GSTIN (if registered B2B)',
      'HSN/SAC Code per line item',
      'Split CGST, SGST, IGST tax columns',
      'Place of Supply (State name and 2-digit state code)'
    ],
    lastUpdated: '2026-01-15'
  },
  GB: {
    code: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧',
    currency: 'GBP',
    currencySymbol: '£',
    taxSystem: 'VAT',
    taxName: 'Value Added Tax (VAT)',
    standardRate: 20,
    reducedRates: [0, 5],
    rates: [0, 5, 20],
    taxAuthority: 'HM Revenue & Customs (HMRC)',
    authorityUrl: 'https://www.gov.uk/government/organisations/hm-revenue-customs',
    registrationThreshold: '£90,000 rolling 12-month taxable turnover',
    filingPeriod: 'Quarterly (Making Tax Digital compliant)',
    description: 'The UK levies VAT on most goods and services supplied by registered businesses, administered under the Making Tax Digital (MTD) mandate.',
    rulesOverview: [
      'Standard Rate (20%): Applies to most goods and services.',
      'Reduced Rate (5%): Home energy, children car seats, mobility aids.',
      'Zero Rate (0%): Most food, children clothes, books, newspapers.',
      'Exempt items: Financial services, insurance, residential property sales.'
    ],
    exemptions: [
      'Education and training provided by recognized institutions',
      'Financial, banking, and insurance services',
      'Health and medical care by registered practitioners',
      'Postage stamps and Royal Mail postal services'
    ],
    invoiceRequirements: [
      'Unique sequential invoice identifier',
      'Business name, trading name, address, and 9-digit VAT number',
      'Tax point (time of supply) and date of issue',
      'Customer name and billing address',
      'Unit price excluding VAT, VAT rate per line, and total VAT charged'
    ],
    lastUpdated: '2026-02-01'
  },
  US: {
    code: 'US',
    name: 'United States',
    flag: '🇺🇸',
    currency: 'USD',
    currencySymbol: '$',
    taxSystem: 'SALES_TAX',
    taxName: 'State and Local Sales Tax',
    standardRate: 7.25,
    reducedRates: [0, 4.0, 6.0, 6.25, 8.25],
    rates: [0, 4.0, 6.0, 7.25, 8.25, 9.5],
    taxAuthority: 'Individual State Departments of Revenue (e.g., CDTFA, NY Dept of Taxation)',
    authorityUrl: 'https://www.irs.gov/businesses/small-businesses-self-employed/state-government-websites',
    registrationThreshold: 'Economic Nexus (commonly $100k sales or 200 transactions per state)',
    filingPeriod: 'Monthly, Quarterly, or Annually depending on state liability volume',
    description: 'The United States has no federal VAT/GST. Instead, 45 states plus DC and thousands of local municipalities levy distinct destination-based Sales and Use Taxes.',
    rulesOverview: [
      'Sales tax is generally single-stage, levied on final retail sales to end consumers.',
      'Wholesale and B2B purchases for resale are exempt with a valid Resale Certificate.',
      'Combined Rate = State Base Rate + County Rate + City Rate + Special District Surtaxes.',
      'South Dakota v. Wayfair created economic nexus requirements for remote online sellers.'
    ],
    exemptions: [
      'Sales for resale with valid exemption certificate',
      'Prescription medicines and medical devices in most jurisdictions',
      'Unprepared grocery food items in many states',
      'Sales to registered non-profit and government entities'
    ],
    invoiceRequirements: [
      'Seller name and business location',
      'Date of purchase',
      'Itemized list of merchandise or taxable services',
      'State & Local Sales tax shown separately or marked as inclusive where permitted',
      'Exemption number if claiming tax-exempt resale'
    ],
    lastUpdated: '2026-01-20'
  },
  CA: {
    code: 'CA',
    name: 'Canada',
    flag: '🇨🇦',
    currency: 'CAD',
    currencySymbol: 'CA$',
    taxSystem: 'GST',
    taxName: 'GST / HST / PST / QST System',
    standardRate: 13,
    reducedRates: [5, 11, 12, 15],
    rates: [5, 11, 12, 13, 15],
    taxAuthority: 'Canada Revenue Agency (CRA) / Revenu Québec',
    authorityUrl: 'https://www.canada.ca/en/revenue-agency.html',
    registrationThreshold: 'CAD $30,000 in worldwide taxable revenue over 4 consecutive quarters',
    filingPeriod: 'Monthly, Quarterly, or Annually based on revenue',
    description: 'Canada combines a federal Goods and Services Tax (GST 5%) with provincial taxes, harmonized in several provinces as HST (13%-15%) or dual-administered with PST/QST.',
    rulesOverview: [
      'Harmonized Sales Tax (HST): ON (13%), NB, NL, NS, PEI (15%).',
      'Federal GST (5%) + Provincial PST: BC (7%), SK (6%), MB (7%).',
      'Federal GST (5%) + Quebec Sales Tax: QC (QST 9.975% = 14.975% combined).',
      'Territories and Alberta: Federal GST (5%) only (no provincial sales tax).'
    ],
    exemptions: [
      'Basic groceries, prescription drugs, medical devices (Zero-rated)',
      'Residential rent and used residential housing',
      'Most health, medical, and dental services',
      'Educational services tutoring and courses leading to degrees'
    ],
    invoiceRequirements: [
      'Business operating name and CRA Business Number (GST/HST account ending in RT0001)',
      'Date of invoice or date tax was charged',
      'Total amount paid or payable',
      'Indication of applicable GST/HST rate and separate tax amounts for amounts > $100'
    ],
    lastUpdated: '2026-01-10'
  },
  AE: {
    code: 'AE',
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    currency: 'AED',
    currencySymbol: 'AED',
    taxSystem: 'VAT',
    taxName: 'Federal Value Added Tax (VAT)',
    standardRate: 5,
    reducedRates: [0],
    rates: [0, 5],
    taxAuthority: 'Federal Tax Authority (FTA)',
    authorityUrl: 'https://tax.gov.ae',
    registrationThreshold: 'AED 375,000 mandatory; AED 187,500 voluntary',
    filingPeriod: 'Quarterly (standard) or Monthly',
    description: 'The UAE levies a single, straightforward 5% standard VAT on the supply of goods and services at each stage of the supply chain.',
    rulesOverview: [
      'Standard Rate: 5% on most commercial goods, professional services, and hospitality.',
      'Zero-Rated (0%): Direct and indirect exports outside GCC implementing states, international transport, certain education and healthcare.',
      'Exempt: Bare land, local passenger transport, residential properties leasing after first supply, certain financial services on margins.'
    ],
    exemptions: [
      'Financial services provided without explicit fee/commission (margin spread)',
      'Residential buildings leasing and subsequent sales',
      'Bare land without structures',
      'Local passenger transport within UAE'
    ],
    invoiceRequirements: [
      'Clearly titled "Tax Invoice" in English or Arabic',
      'Supplier Name, Address, and 15-digit Tax Registration Number (TRN)',
      'Customer TRN if registered recipient',
      'Sequential Tax Invoice Number and Date of supply',
      'Gross amount, VAT amount charged in AED, and exchange rate if foreign currency'
    ],
    lastUpdated: '2026-02-10'
  },
  SA: {
    code: 'SA',
    name: 'Saudi Arabia',
    flag: '🇸🇦',
    currency: 'SAR',
    currencySymbol: 'SAR',
    taxSystem: 'VAT',
    taxName: 'Zakat, Tax and Customs Authority VAT',
    standardRate: 15,
    reducedRates: [0],
    rates: [0, 15],
    taxAuthority: 'Zakat, Tax and Customs Authority (ZATCA)',
    authorityUrl: 'https://zatca.gov.sa',
    registrationThreshold: 'SAR 375,000 mandatory',
    filingPeriod: 'Monthly for annual revenues > SAR 40M; Quarterly otherwise',
    description: 'Saudi Arabia operates a 15% standard VAT rate alongside mandatory phase-2 Fatoora e-invoicing cryptographic clearance.',
    rulesOverview: [
      'Standard 15% VAT across general goods, services, telecom, and consumer supplies.',
      'Zero-rated exports, qualifying medicines, and qualifying international transport.',
      'Fatoora phase-2 XML integration and embedded cryptographic QR codes required.'
    ],
    exemptions: [
      'Margin-based financial services and interest fees',
      'Residential real estate leasing',
      'Government sovereign services'
    ],
    invoiceRequirements: [
      'ZATCA compliant QR code',
      'Tax Registration Number (TRN) of supplier and buyer',
      'Itemized line description with 15% VAT split',
      'Cryptographic stamp for B2B clearance'
    ],
    lastUpdated: '2026-01-28'
  },
  AU: {
    code: 'AU',
    name: 'Australia',
    flag: '🇦🇺',
    currency: 'AUD',
    currencySymbol: 'A$',
    taxSystem: 'GST',
    taxName: 'Goods and Services Tax (GST)',
    standardRate: 10,
    reducedRates: [0],
    rates: [0, 10],
    taxAuthority: 'Australian Taxation Office (ATO)',
    authorityUrl: 'https://www.ato.gov.au',
    registrationThreshold: 'AUD $75,000 ($150,000 for non-profits)',
    filingPeriod: 'Business Activity Statement (BAS) Quarterly or Monthly',
    description: 'Australia levies a broad-based 10% GST on most goods, services, and other items sold or consumed in Australia.',
    rulesOverview: [
      'Standard Rate: 10% on most supplies.',
      'GST-Free: Most basic food, medical supplies, education courses, international travel, exports.',
      'Input Taxed: Financial supplies, residential rent.'
    ],
    exemptions: [
      'Basic human nutrition groceries (bread, milk, fresh meat/veg)',
      'Eligible medical and disability care supplies',
      'Accredited educational courses and textbooks',
      'Exported goods exported within 60 days'
    ],
    invoiceRequirements: [
      'Document explicitly states "Tax Invoice"',
      'Seller Australian Business Number (ABN) and business identity',
      'Date of issue and brief description of items',
      'GST amount shown separately or statement "Total price includes GST"'
    ],
    lastUpdated: '2026-02-05'
  },
  SG: {
    code: 'SG',
    name: 'Singapore',
    flag: '🇸🇬',
    currency: 'SGD',
    currencySymbol: 'S$',
    taxSystem: 'GST',
    taxName: 'Goods and Services Tax (GST)',
    standardRate: 9,
    reducedRates: [0],
    rates: [0, 9],
    taxAuthority: 'Inland Revenue Authority of Singapore (IRAS)',
    authorityUrl: 'https://www.iras.gov.sg',
    registrationThreshold: 'SGD $1,000,000 retrospective or prospective taxable turnover',
    filingPeriod: 'Quarterly (Form GST F5)',
    description: 'Singapore operates a multi-stage consumption tax levied at 9% on goods and services as well as imported digital services (OVR).',
    rulesOverview: [
      'Standard Rate: 9% effective from Jan 1, 2024 onwards.',
      'Zero-Rated: Exports of goods and international cross-border services.',
      'Exempt Supplies: Financial services, sale and lease of residential properties, investment precious metals.'
    ],
    exemptions: [
      'Digital payment tokens and virtual financial supplies',
      'Residential property leasing and residential developer sales',
      'Import and supply of investment-grade gold and precious metals'
    ],
    invoiceRequirements: [
      'Supplier Name, Address, and 9/10-digit GST Registration Number',
      'Sequential invoice serial number',
      'Customer name and address for invoices over S$1,000',
      'Breakdown of total amount payable before 9% GST and total GST in SGD'
    ],
    lastUpdated: '2026-01-01'
  },
  NZ: {
    code: 'NZ',
    name: 'New Zealand',
    flag: '🇳🇿',
    currency: 'NZD',
    currencySymbol: 'NZ$',
    taxSystem: 'GST',
    taxName: 'Goods and Services Tax (GST)',
    standardRate: 15,
    reducedRates: [0],
    rates: [0, 15],
    taxAuthority: 'Inland Revenue (Te Tari Taake - IRD)',
    authorityUrl: 'https://www.ird.govt.nz',
    registrationThreshold: 'NZD $60,000 turnover over past 12 months or expected 12 months',
    filingPeriod: 'Monthly, Two-monthly, or Six-monthly based on size',
    description: 'New Zealand operates one of the world’s purest broad-based consumption tax models with virtually zero item exemptions at 15%.',
    rulesOverview: [
      'Broadest standard rate: 15% applies to nearly all goods and services including food and clothing.',
      'Zero-rated supplies: Exports, sale of a business as a going concern, duty-free sales.',
      'Exempt supplies: Financial services, residential rental accommodation, supply of fine metals.'
    ],
    exemptions: [
      'Residential rental property payments',
      'Financial services fee spreads and credit interest',
      'Donated goods sold by non-profit entities'
    ],
    invoiceRequirements: [
      'Taxable Supply Information (TSI) format',
      'Supplier name and GST number',
      'Date of supply and description of goods/services',
      'Total amount charged and GST rate/amount'
    ],
    lastUpdated: '2026-01-18'
  },
  DE: {
    code: 'DE',
    name: 'Germany',
    flag: '🇩🇪',
    currency: 'EUR',
    currencySymbol: '€',
    taxSystem: 'VAT',
    taxName: 'Umsatzsteuer (USt) / Mehrwertsteuer (MwSt)',
    standardRate: 19,
    reducedRates: [7, 0],
    rates: [0, 7, 19],
    taxAuthority: 'Bundeszentralamt für Steuern (BZSt) / Local Finanzamt',
    authorityUrl: 'https://www.bzst.de',
    registrationThreshold: '€22,000 previous year and €50,000 current year',
    filingPeriod: 'Monthly or Quarterly (Umsatzsteuer-Voranmeldung)',
    description: 'Germany enforces European Council Directive VAT compliance with a 19% standard rate and a 7% reduced rate on everyday essentials.',
    rulesOverview: [
      'Standard Rate (19%): General supplies of goods and commercial services.',
      'Reduced Rate (7%): Foodstuffs, books, newspapers, cultural events, passenger rail transport.',
      'Intra-Community B2B supplies to EU VAT registered companies are reverse-charged at 0%.'
    ],
    exemptions: [
      'Medical and nursing care services',
      'Educational training and university curricula',
      'Banking transactions and insurance mediation'
    ],
    invoiceRequirements: [
      'Complete legal name and address of supplier and recipient',
      'German Steuernummer or EU VAT ID (USt-IdNr.)',
      'Sequential invoice number, delivery date, tax net and gross amounts per tax bracket'
    ],
    lastUpdated: '2026-02-12'
  },
  FR: {
    code: 'FR',
    name: 'France',
    flag: '🇫🇷',
    currency: 'EUR',
    currencySymbol: '€',
    taxSystem: 'VAT',
    taxName: 'Taxe sur la Valeur Ajoutée (TVA)',
    standardRate: 20,
    reducedRates: [10, 5.5, 2.1],
    rates: [2.1, 5.5, 10, 20],
    taxAuthority: 'Direction Générale des Finances Publiques (DGFiP)',
    authorityUrl: 'https://www.impots.gouv.fr',
    registrationThreshold: '€91,900 (goods) or €36,800 (services) franchise en base',
    filingPeriod: 'Monthly (CA3 form) or Quarterly',
    description: 'France utilizes a multi-tiered TVA system ranging from standard 20% down to super-reduced 2.1% rates.',
    rulesOverview: [
      'Standard (20%): Standard products, luxury items, consultancy.',
      'Intermediate (10%): Restaurant meals, public transport, renovation works.',
      'Reduced (5.5%): Basic foods, books, renewable energy equipment.',
      'Super-reduced (2.1%): Reimbursable medications and press publications.'
    ],
    exemptions: [
      'Medical consultations and dental practices',
      'Non-profit educational activities',
      'Financial operations and reinsurance'
    ],
    invoiceRequirements: [
      'Mentions obligatoires: Numéro TVA intracommunautaire',
      'SIRET / RCS registration number',
      'Date of supply, detailed line prices excluding TVA, and TVA rates per category'
    ],
    lastUpdated: '2026-01-22'
  },
  NL: {
    code: 'NL',
    name: 'Netherlands',
    flag: '🇳🇱',
    currency: 'EUR',
    currencySymbol: '€',
    taxSystem: 'VAT',
    taxName: 'Belasting over de Toegevoegde Waarde (Btw)',
    standardRate: 21,
    reducedRates: [9, 0],
    rates: [0, 9, 21],
    taxAuthority: 'Belastingdienst',
    authorityUrl: 'https://www.belastingdienst.nl',
    registrationThreshold: 'KOR scheme option up to €20,000 turnover',
    filingPeriod: 'Quarterly (standard) or Monthly (Btw-aangifte)',
    description: 'The Netherlands operates a transparent 21% standard Btw and 9% reduced Btw rate alongside automated digital returns.',
    rulesOverview: [
      'Standard 21%: General trade and modern digital supplies.',
      'Reduced 9%: Groceries, water, books, pharmaceuticals, hotel stays, hairdressing.',
      'Zero 0%: International shipping, intra-EU cross-border trade.'
    ],
    exemptions: [
      'Childcare services and youth care',
      'Funeral services',
      'Radio and television broadcasting'
    ],
    invoiceRequirements: [
      'KvK (Chamber of Commerce) number and Btw-identificatienummer',
      'Client address details and sequential invoice numbering',
      'Net amount, applicable Btw rate, and Btw amount in EUR'
    ],
    lastUpdated: '2026-02-08'
  },
  JP: {
    code: 'JP',
    name: 'Japan',
    flag: '🇯🇵',
    currency: 'JPY',
    currencySymbol: '¥',
    taxSystem: 'VAT',
    taxName: 'Japanese Consumption Tax (JCT)',
    standardRate: 10,
    reducedRates: [8],
    rates: [8, 10],
    taxAuthority: 'National Tax Agency (NTA)',
    authorityUrl: 'https://www.nta.go.jp',
    registrationThreshold: '¥10,000,000 base period taxable sales',
    filingPeriod: 'Annual or Quarterly based on prior tax amount',
    description: 'Japan levies Japanese Consumption Tax (JCT) with a Qualified Invoice System (QIS) requiring registered T-numbers.',
    rulesOverview: [
      'Standard Rate (10%): Combined 7.8% National + 2.2% Local Consumption Tax.',
      'Reduced Rate (8%): Food and beverages (excluding dining out and alcohol) and subscriptions.',
      'Qualified Invoice System requires sellers to register a T-number to provide input tax deductibility.'
    ],
    exemptions: [
      'Interest on loans and financial insurance premiums',
      'Medical fees covered by social health insurance',
      'Tuition fees for certified schools'
    ],
    invoiceRequirements: [
      'Qualified Invoice Issuer Registration Number (T + 13 digits)',
      'Transaction date and description with reduced-rate items marked with *',
      'Subtotal grouped by 10% and 8% tax rates and respective tax amounts'
    ],
    lastUpdated: '2026-01-30'
  },
  CH: {
    code: 'CH',
    name: 'Switzerland',
    flag: '🇨🇭',
    currency: 'CHF',
    currencySymbol: 'CHF',
    taxSystem: 'VAT',
    taxName: 'Mehrwertsteuer (MWST) / Taxe sur la valeur ajoutée (TVA)',
    standardRate: 8.1,
    reducedRates: [2.6, 3.8],
    rates: [2.6, 3.8, 8.1],
    taxAuthority: 'Federal Tax Administration (FTA - ESTV)',
    authorityUrl: 'https://www.estv.admin.ch',
    registrationThreshold: 'CHF 100,000 worldwide turnover',
    filingPeriod: 'Quarterly (standard) or Semi-annually',
    description: 'Switzerland features some of Europe’s lowest VAT rates, adjusted in 2024 to 8.1% standard and 2.6% reduced.',
    rulesOverview: [
      'Standard Rate: 8.1% on standard goods, motor vehicles, advisory services.',
      'Reduced Rate: 2.6% on food, non-alcoholic drinks, books, medicine.',
      'Special Accommodation Rate: 3.8% on hotel lodging and overnight stays.'
    ],
    exemptions: [
      'Healthcare and nursing therapies',
      'Cultural services, theater, and concerts',
      'Real estate transfers and leasing'
    ],
    invoiceRequirements: [
      'Supplier name, address, and MWST/TVA registration number (CHE-xxx.xxx.xxx MWST)',
      'Detailed item line pricing with exact Swiss VAT rate applicable',
      'Total tax charged in CHF or foreign currency with official FTA exchange rate'
    ],
    lastUpdated: '2026-01-01'
  }
};

export const INITIAL_TAX_RULES: TaxRule[] = [
  {
    id: 'rule-in-gst-18',
    countryCode: 'IN',
    countryName: 'India',
    taxType: 'GST',
    rate: 18,
    standardRate: 18,
    taxName: 'GST 18%',
    category: 'IT & Professional Services',
    threshold: '₹20 Lakhs / year',
    name: 'India Standard GST (18%)',
    description: 'Standard rate for IT services, software, capital goods, and most manufactured products.',
    components: [
      { name: 'CGST', sharePercent: 50 },
      { name: 'SGST', sharePercent: 50 },
    ],
    effectiveDate: '2017-07-01',
    lastUpdated: '2026-01-15',
    sourceAuthority: 'GST Council / CBIC Notification No. 1/2017-Central Tax',
    sourceUrl: 'https://cbic-gst.gov.in',
    isActive: true,
  },
  {
    id: 'rule-in-gst-12',
    countryCode: 'IN',
    countryName: 'India',
    taxType: 'GST',
    rate: 12,
    standardRate: 12,
    taxName: 'GST 12%',
    category: 'Processed Food & Hardware',
    threshold: '₹40 Lakhs / year',
    name: 'India Reduced GST (12%)',
    description: 'Applies to computers, processed foods, pharmaceuticals, business class tickets.',
    components: [
      { name: 'CGST', sharePercent: 50 },
      { name: 'SGST', sharePercent: 50 },
    ],
    effectiveDate: '2017-07-01',
    lastUpdated: '2026-01-15',
    sourceAuthority: 'CBIC Rate Schedule',
    sourceUrl: 'https://cbic-gst.gov.in',
    isActive: true,
  },
  {
    id: 'rule-in-gst-5',
    countryCode: 'IN',
    countryName: 'India',
    taxType: 'GST',
    rate: 5,
    standardRate: 5,
    taxName: 'GST 5%',
    category: 'Apparel & Essential Groceries',
    threshold: '₹40 Lakhs / year',
    name: 'India Essential GST (5%)',
    description: 'Applies to essential apparel (<₹1,000), footwear, tea, spices, domestic air travel.',
    components: [
      { name: 'CGST', sharePercent: 50 },
      { name: 'SGST', sharePercent: 50 },
    ],
    effectiveDate: '2017-07-01',
    lastUpdated: '2026-01-15',
    sourceAuthority: 'CBIC Rate Schedule',
    sourceUrl: 'https://cbic-gst.gov.in',
    isActive: true,
  },
  {
    id: 'rule-in-gst-28',
    countryCode: 'IN',
    countryName: 'India',
    taxType: 'GST',
    rate: 28,
    standardRate: 28,
    taxName: 'GST 28%',
    category: 'Automotive & Luxury',
    threshold: '₹40 Lakhs / year',
    name: 'India Luxury GST (28%)',
    description: 'Applies to luxury automobiles, aerated drinks, tobacco products, and casino gaming.',
    components: [
      { name: 'CGST', sharePercent: 50 },
      { name: 'SGST', sharePercent: 50 },
    ],
    effectiveDate: '2017-07-01',
    lastUpdated: '2026-01-15',
    sourceAuthority: 'CBIC Rate Schedule',
    sourceUrl: 'https://cbic-gst.gov.in',
    isActive: true,
  },
  {
    id: 'rule-gb-vat-20',
    countryCode: 'GB',
    countryName: 'United Kingdom',
    taxType: 'VAT',
    rate: 20,
    standardRate: 20,
    taxName: 'VAT 20%',
    category: 'Standard Commercial Goods & Services',
    threshold: '£90,000 / year',
    name: 'UK Standard VAT (20%)',
    description: 'Standard VAT rate applicable on most commercial items and digital services in the UK.',
    effectiveDate: '2011-01-04',
    lastUpdated: '2026-02-01',
    sourceAuthority: 'HMRC VAT Notice 700',
    sourceUrl: 'https://www.gov.uk/vat-rates',
    isActive: true,
  },
  {
    id: 'rule-us-ca-sales',
    countryCode: 'US',
    countryName: 'United States',
    region: 'California (CA)',
    taxType: 'SALES_TAX',
    rate: 7.25,
    standardRate: 7.25,
    taxName: 'Sales Tax 7.25%',
    category: 'Retail Sales & Digital Products',
    threshold: '$100,000 / year',
    name: 'California Combined State Base (7.25%)',
    description: 'State base rate 6.00% + mandatory local rate 1.25% (district taxes may add 0.1% to 3.0%).',
    components: [
      { name: 'State General', sharePercent: 82.76 },
      { name: 'Local County/City', sharePercent: 17.24 },
    ],
    effectiveDate: '2017-01-01',
    lastUpdated: '2026-01-20',
    sourceAuthority: 'California Department of Tax and Fee Administration (CDTFA)',
    sourceUrl: 'https://www.cdtfa.ca.gov',
    isActive: true,
  },
  {
    id: 'rule-ae-vat-5',
    countryCode: 'AE',
    countryName: 'United Arab Emirates',
    taxType: 'VAT',
    rate: 5,
    standardRate: 5,
    taxName: 'VAT 5%',
    category: 'Commercial Supplies & Hospitality',
    threshold: 'AED 375,000 / year',
    name: 'UAE Standard VAT (5%)',
    description: 'Federal Tax Authority standard rate across retail, corporate and commercial supplies.',
    effectiveDate: '2018-01-01',
    lastUpdated: '2026-02-10',
    sourceAuthority: 'Federal Tax Authority (FTA) Decree Law No. 8 of 2017',
    sourceUrl: 'https://tax.gov.ae',
    isActive: true,
  }
];

export function roundDecimal(value: number, decimals: number = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round((Number(value) + Number.EPSILON) * factor) / factor;
}

export function calculateTaxExclusive(params: {
  netAmount: number;
  taxRate: number;
  countryCode?: string;
  isInterState?: boolean;
  customComponents?: { name: string; sharePercent: number }[];
}): TaxBreakdown {
  const net = roundDecimal(Math.max(0, params.netAmount));
  const rate = roundDecimal(Math.max(0, params.taxRate), 4);
  const totalTax = roundDecimal(net * (rate / 100));
  const gross = roundDecimal(net + totalTax);

  const components = buildTaxComponents({
    subtotal: net,
    totalTax,
    rate,
    countryCode: params.countryCode,
    isInterState: params.isInterState,
    customComponents: params.customComponents,
  });

  return {
    taxName: getTaxLabel(params.countryCode),
    totalRate: rate,
    totalTax,
    subtotal: net,
    grossTotal: gross,
    components,
    netAmount: net,
    taxAmount: totalTax,
    grossAmount: gross,
  };
}

export function calculateTaxInclusive(params: {
  grossAmount: number;
  taxRate: number;
  countryCode?: string;
  isInterState?: boolean;
  customComponents?: { name: string; sharePercent: number }[];
}): TaxBreakdown {
  const gross = roundDecimal(Math.max(0, params.grossAmount));
  const rate = roundDecimal(Math.max(0, params.taxRate), 4);
  
  const net = roundDecimal(gross / (1 + rate / 100));
  const totalTax = roundDecimal(gross - net);

  const components = buildTaxComponents({
    subtotal: net,
    totalTax,
    rate,
    countryCode: params.countryCode,
    isInterState: params.isInterState,
    customComponents: params.customComponents,
  });

  return {
    taxName: getTaxLabel(params.countryCode),
    totalRate: rate,
    totalTax,
    subtotal: net,
    grossTotal: gross,
    components,
    netAmount: net,
    taxAmount: totalTax,
    grossAmount: gross,
  };
}

export function calculateReverseTax(grossAmount: number, taxRate: number) {
  const gross = roundDecimal(Math.max(0, grossAmount));
  const rate = roundDecimal(Math.max(0, taxRate), 4);
  const net = roundDecimal(gross / (1 + rate / 100));
  const tax = roundDecimal(gross - net);

  return {
    grossAmount: gross,
    taxRate: rate,
    netAmount: net,
    taxAmount: tax,
    baseAmount: net,
    formula: `Net Amount = Gross / (1 + ${rate}/100) = ${gross} / ${(1 + rate / 100).toFixed(4)} = ${net}`,
  };
}

export function calculateDiscountAndTax(params: {
  listPrice: number;
  discountValue: number;
  discountType: 'PERCENT' | 'FIXED';
  taxRate: number;
  isInclusive?: boolean;
}) {
  const list = roundDecimal(Math.max(0, params.listPrice));
  let discountAmount = 0;

  if (params.discountType === 'PERCENT') {
    discountAmount = roundDecimal(list * (Math.min(100, Math.max(0, params.discountValue)) / 100));
  } else {
    discountAmount = roundDecimal(Math.min(list, Math.max(0, params.discountValue)));
  }

  const discountedNet = roundDecimal(Math.max(0, list - discountAmount));
  const rate = roundDecimal(Math.max(0, params.taxRate), 4);

  if (params.isInclusive) {
    const net = roundDecimal(discountedNet / (1 + rate / 100));
    const tax = roundDecimal(discountedNet - net);
    return {
      listPrice: list,
      originalPrice: list,
      discountAmount,
      netBeforeTax: net,
      netAmount: net,
      taxAmount: tax,
      grossAmount: discountedNet,
      finalPayable: discountedNet,
      effectiveSavings: discountAmount,
    };
  } else {
    const tax = roundDecimal(discountedNet * (rate / 100));
    const total = roundDecimal(discountedNet + tax);
    return {
      listPrice: list,
      originalPrice: list,
      discountAmount,
      netBeforeTax: discountedNet,
      netAmount: discountedNet,
      taxAmount: tax,
      grossAmount: total,
      finalPayable: total,
      effectiveSavings: discountAmount,
    };
  }
}

export function calculateProfitMargin(params: {
  costPrice: number;
  sellingPrice: number;
  taxRate?: number;
  isTaxInclusive?: boolean;
}) {
  const cost = roundDecimal(Math.max(0, params.costPrice));
  const sell = roundDecimal(Math.max(0, params.sellingPrice));
  const rate = roundDecimal(Math.max(0, params.taxRate || 0));

  let revenueNet = sell;
  let taxCollected = 0;

  if (rate > 0) {
    if (params.isTaxInclusive) {
      revenueNet = roundDecimal(sell / (1 + rate / 100));
      taxCollected = roundDecimal(sell - revenueNet);
    } else {
      revenueNet = sell;
      taxCollected = roundDecimal(sell * (rate / 100));
    }
  }

  const grossProfit = roundDecimal(revenueNet - cost);
  const profitMarginPercent = revenueNet > 0 ? roundDecimal((grossProfit / revenueNet) * 100) : 0;
  const markupPercent = cost > 0 ? roundDecimal((grossProfit / cost) * 100) : 0;

  return {
    costPrice: cost,
    sellingPrice: sell,
    revenueNet,
    taxCollected,
    taxAmount: taxCollected,
    grossProfit,
    profit: grossProfit,
    netProfit: grossProfit,
    profitMarginPercent,
    marginPercentage: profitMarginPercent,
    markupPercent,
    markupPercentage: markupPercent,
  };
}

export function calculateMultiItemTax(items: { quantity: number; unitPrice: number; taxRate: number; discountPercent?: number }[]): {
  subtotal: number;
  totalTax: number;
  grossTotal: number;
  effectiveTaxRate: number;
} {
  let subtotal = 0;
  let totalTax = 0;

  items.forEach((item) => {
    const qty = Math.max(0, item.quantity || 1);
    const price = Math.max(0, item.unitPrice || 0);
    const discPercent = Math.min(100, Math.max(0, item.discountPercent || 0));
    const lineNet = roundDecimal(qty * price * (1 - discPercent / 100));
    const lineTax = roundDecimal(lineNet * ((item.taxRate || 0) / 100));

    subtotal += lineNet;
    totalTax += lineTax;
  });

  subtotal = roundDecimal(subtotal);
  totalTax = roundDecimal(totalTax);
  const grossTotal = roundDecimal(subtotal + totalTax);
  const effectiveTaxRate = subtotal > 0 ? roundDecimal((totalTax / subtotal) * 100) : 0;

  return {
    subtotal,
    totalTax,
    grossTotal,
    effectiveTaxRate,
  };
}

function getTaxLabel(countryCode?: string): string {
  if (!countryCode) return 'Tax';
  const config = COUNTRY_TAX_CONFIGS[countryCode];
  if (!config) return 'Tax';
  return config.taxName;
}

function buildTaxComponents(params: {
  subtotal: number;
  totalTax: number;
  rate: number;
  countryCode?: string;
  isInterState?: boolean;
  customComponents?: { name: string; sharePercent: number }[];
}): TaxComponent[] {
  const { subtotal, totalTax, rate, countryCode, isInterState, customComponents } = params;

  if (customComponents && customComponents.length > 0) {
    return customComponents.map((comp) => {
      const compRate = roundDecimal(rate * (comp.sharePercent / 100), 2);
      const compAmount = roundDecimal(totalTax * (comp.sharePercent / 100));
      return {
        name: comp.name,
        rate: compRate,
        amount: compAmount,
      };
    });
  }

  if (countryCode === 'IN') {
    if (isInterState) {
      return [
        {
          name: 'IGST (Integrated GST)',
          rate: rate,
          amount: totalTax,
        },
      ];
    } else {
      const halfRate = roundDecimal(rate / 2, 2);
      const halfTax = roundDecimal(totalTax / 2);
      const remainder = roundDecimal(totalTax - halfTax);
      return [
        {
          name: 'CGST (Central GST)',
          rate: halfRate,
          amount: halfTax,
        },
        {
          name: 'SGST (State GST)',
          rate: halfRate,
          amount: remainder,
        },
      ];
    }
  }

  if (countryCode === 'US') {
    const stateRate = roundDecimal(rate * 0.75, 2);
    const localRate = roundDecimal(rate - stateRate, 2);
    const stateTax = roundDecimal(totalTax * 0.75);
    const localTax = roundDecimal(totalTax - stateTax);

    return [
      { name: 'State Sales Tax', rate: stateRate, amount: stateTax },
      { name: 'Local / District Surtax', rate: localRate, amount: localTax },
    ];
  }

  if (countryCode === 'CA') {
    if (rate > 5) {
      const fedRate = 5;
      const provRate = roundDecimal(rate - 5, 2);
      const fedTax = roundDecimal(subtotal * (fedRate / 100));
      const provTax = roundDecimal(totalTax - fedTax);
      return [
        { name: 'Federal GST (5%)', rate: fedRate, amount: fedTax },
        { name: 'Provincial Component', rate: provRate, amount: provTax },
      ];
    } else {
      return [{ name: 'Federal GST', rate: rate, amount: totalTax }];
    }
  }

  const label = countryCode && COUNTRY_TAX_CONFIGS[countryCode] ? COUNTRY_TAX_CONFIGS[countryCode].taxSystem : 'Tax';
  return [
    {
      name: `${label} (${rate}%)`,
      rate: rate,
      amount: totalTax,
    },
  ];
}

// ==========================================
// SPECIALIZED STATUTORY & FINANCIAL CALCULATORS
// ==========================================

export function calculateEWayBillEligibility(params: {
  consignmentValue: number;
  distanceKm: number;
  isInterState?: boolean;
}) {
  const { consignmentValue, distanceKm, isInterState = false } = params;
  const threshold = 50000; // ₹50,000 statutory limit
  const isRequired = consignmentValue >= threshold;
  const validityDays = Math.max(1, Math.ceil(distanceKm / 100)); // 1 day per 100 km
  const estimatedTax = roundDecimal(consignmentValue * 0.18, 2); // 18% standard GST
  const minPenalty = Math.max(10000, estimatedTax);

  return {
    isRequired,
    threshold,
    validityDays,
    estimatedTax,
    minPenalty,
    statutoryRule: isInterState
      ? 'Mandatory Inter-State E-Way Bill Rule 138'
      : 'Mandatory Intra-State E-Way Bill Rule 138',
  };
}

export function calculateSalaryTakeHome(params: {
  ctc: number;
  basicPercent?: number;
  hraPercent?: number;
  epfOption?: boolean;
  regime?: 'NEW' | 'OLD';
}) {
  const { ctc, basicPercent = 50, hraPercent = 20, epfOption = true, regime = 'NEW' } = params;

  const basicAnnual = roundDecimal(ctc * (basicPercent / 100), 2);
  const hraAnnual = roundDecimal(ctc * (hraPercent / 100), 2);

  // EPF Employee (12% of basic capped at ₹1800/mo = ₹21,600/yr or actual)
  const monthlyBasic = basicAnnual / 12;
  const monthlyEpf = epfOption ? Math.min(1800, monthlyBasic * 0.12) : 0;
  const annualEpfEmployee = monthlyEpf * 12;
  const annualEpfEmployer = annualEpfEmployee;

  // Professional Tax (₹2400 / yr)
  const annualPt = 2400;

  // Standard Deduction (₹75,000 for New Regime, ₹50,000 for Old Regime)
  const stdDeduction = regime === 'NEW' ? 75000 : 50000;

  let taxableIncome = Math.max(0, ctc - stdDeduction - (regime === 'OLD' ? annualEpfEmployee : 0));
  let annualTax = 0;

  if (regime === 'NEW') {
    if (taxableIncome <= 700000) {
      annualTax = 0; // Sec 87A rebate
    } else {
      if (taxableIncome > 300000) annualTax += Math.min(400000, taxableIncome - 300000) * 0.05;
      if (taxableIncome > 700000) annualTax += Math.min(300000, taxableIncome - 700000) * 0.10;
      if (taxableIncome > 1000000) annualTax += Math.min(200000, taxableIncome - 1000000) * 0.15;
      if (taxableIncome > 1200000) annualTax += Math.min(300000, taxableIncome - 1200000) * 0.20;
      if (taxableIncome > 1500000) annualTax += (taxableIncome - 1500000) * 0.30;
    }
  } else {
    if (taxableIncome <= 500000) {
      annualTax = 0; // Sec 87A rebate
    } else {
      if (taxableIncome > 250000) annualTax += Math.min(250000, taxableIncome - 250000) * 0.05;
      if (taxableIncome > 500000) annualTax += Math.min(500000, taxableIncome - 500000) * 0.20;
      if (taxableIncome > 1000000) annualTax += (taxableIncome - 1000000) * 0.30;
    }
  }

  const cess = annualTax * 0.04; // 4% Cess
  const totalAnnualTax = roundDecimal(annualTax + cess, 2);

  const totalDeductionsAnnual = annualEpfEmployee + annualPt + totalAnnualTax;
  const netTakeHomeAnnual = Math.max(0, ctc - annualEpfEmployer - totalDeductionsAnnual);
  const netTakeHomeMonthly = roundDecimal(netTakeHomeAnnual / 12, 2);

  return {
    ctc,
    basicAnnual,
    hraAnnual,
    annualEpfEmployee,
    annualPt,
    totalAnnualTax,
    monthlyTax: roundDecimal(totalAnnualTax / 12, 2),
    netTakeHomeMonthly,
    netTakeHomeAnnual,
    taxableIncome,
  };
}

export function calculateExportLutTax(params: {
  foreignAmount: number;
  exchangeRate?: number;
}) {
  const { foreignAmount, exchangeRate = 83.75 } = params;
  const convertedInrBase = roundDecimal(foreignAmount * exchangeRate, 2);
  const savedGstExemption = roundDecimal(convertedInrBase * 0.18, 2); // 18% saved GST
  const estimatedAdvanceTax = roundDecimal(convertedInrBase * 0.15, 2); // 15% estimated advance tax

  return {
    foreignAmount,
    exchangeRate,
    convertedInrBase,
    savedGstExemption,
    estimatedAdvanceTax,
    statutoryRule: '0% Zero-Rated Export Exemption under LUT (Rule 96A)',
  };
}

export function calculateCryptoTax(params: {
  buyValue: number;
  sellValue: number;
}) {
  const { buyValue, sellValue } = params;
  const gain = Math.max(0, roundDecimal(sellValue - buyValue, 2));
  const tds1Percent = roundDecimal(sellValue * 0.01, 2);
  const flatTax30Percent = roundDecimal(gain * 0.30, 2);
  const cess4Percent = roundDecimal(flatTax30Percent * 0.04, 2);
  const totalTaxPayable = roundDecimal(flatTax30Percent + cess4Percent, 2);
  const netProfitPostTax = roundDecimal(gain - totalTaxPayable, 2);

  return {
    buyValue,
    sellValue,
    gain,
    tds1Percent,
    flatTax30Percent,
    cess4Percent,
    totalTaxPayable,
    netProfitPostTax,
  };
}

export function calculateLatePaymentInterest(params: {
  invoiceAmount: number;
  overdueDays: number;
  interestRatePannum?: number;
}) {
  const { invoiceAmount, overdueDays, interestRatePannum = 18 } = params;
  const dailyRate = (interestRatePannum / 100) / 365;
  const interestAmount = roundDecimal(invoiceAmount * dailyRate * overdueDays, 2);
  const statutoryRecoveryCharge = Math.max(1000, roundDecimal(invoiceAmount * 0.02, 2));
  const totalClaimableAmount = roundDecimal(invoiceAmount + interestAmount + statutoryRecoveryCharge, 2);

  return {
    invoiceAmount,
    overdueDays,
    interestRatePannum,
    interestAmount,
    statutoryRecoveryCharge,
    totalClaimableAmount,
  };
}

export function calculateCagrAndRunway(params: {
  initialVal: number;
  finalVal: number;
  years: number;
  monthlyBurn?: number;
  cashReserve?: number;
}) {
  const { initialVal, finalVal, years, monthlyBurn = 0, cashReserve = 0 } = params;
  const cagrRatio = initialVal > 0 && finalVal > 0 ? Math.pow(finalVal / initialVal, 1 / Math.max(1, years)) - 1 : 0;
  const cagrPercent = roundDecimal(cagrRatio * 100, 2);
  const runwayMonths = monthlyBurn > 0 ? roundDecimal(cashReserve / monthlyBurn, 1) : 999;

  return {
    cagrPercent,
    runwayMonths,
    totalGrowthMultiplier: roundDecimal(finalVal / (initialVal || 1), 2),
  };
}

export interface LoanEmiParams {
  principal: number;
  annualInterestRate: number;
  tenureMonths: number;
  processingFeePercent?: number;
  monthlyPrepayment?: number;
}

export interface AmortizationRow {
  month: number;
  openingBalance: number;
  emi: number;
  principalPaid: number;
  interestPaid: number;
  closingBalance: number;
}

export function calculateLoanEmiSchedule(params: LoanEmiParams) {
  const { principal, annualInterestRate, tenureMonths, processingFeePercent = 1, monthlyPrepayment = 0 } = params;
  const monthlyRate = annualInterestRate / 12 / 100;

  let emi = 0;
  if (monthlyRate > 0) {
    emi = roundDecimal(
      (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
        (Math.pow(1 + monthlyRate, tenureMonths) - 1),
      2
    );
  } else {
    emi = roundDecimal(principal / Math.max(1, tenureMonths), 2);
  }

  const processingFeeAmount = roundDecimal(principal * (processingFeePercent / 100), 2);

  let balance = principal;
  let totalInterest = 0;
  const schedule: AmortizationRow[] = [];

  for (let month = 1; month <= tenureMonths && balance > 0; month++) {
    const openingBalance = balance;
    const interestForMonth = roundDecimal(openingBalance * monthlyRate, 2);
    let principalForMonth = roundDecimal(emi - interestForMonth + monthlyPrepayment, 2);

    if (principalForMonth > openingBalance) {
      principalForMonth = openingBalance;
    }

    const closingBalance = Math.max(0, roundDecimal(openingBalance - principalForMonth, 2));
    totalInterest += interestForMonth;
    balance = closingBalance;

    schedule.push({
      month,
      openingBalance,
      emi: roundDecimal(principalForMonth + interestForMonth, 2),
      principalPaid: principalForMonth,
      interestPaid: interestForMonth,
      closingBalance,
    });
  }

  totalInterest = roundDecimal(totalInterest, 2);
  const totalPayment = roundDecimal(principal + totalInterest + processingFeeAmount, 2);

  return {
    principal,
    annualInterestRate,
    tenureMonths,
    emi,
    processingFeeAmount,
    totalInterest,
    totalPayment,
    schedule,
  };
}

export interface FreelancerRateParams {
  targetNetIncome: number;
  annualOverheads: number;
  billableHoursPerWeek: number;
  vacationWeeks: number;
  taxRatePercent: number;
}

export function calculateFreelancerRate(params: FreelancerRateParams) {
  const { targetNetIncome, annualOverheads, billableHoursPerWeek, vacationWeeks, taxRatePercent = 25 } = params;

  const taxFactor = Math.max(0.1, 1 - taxRatePercent / 100);
  const requiredGrossIncome = roundDecimal(targetNetIncome / taxFactor, 2);
  const totalRevenueNeeded = roundDecimal(requiredGrossIncome + annualOverheads, 2);

  const workingWeeks = Math.max(1, 52 - vacationWeeks);
  const totalBillableHoursYear = workingWeeks * billableHoursPerWeek;

  const minHourlyRate = totalBillableHoursYear > 0 ? roundDecimal(totalRevenueNeeded / totalBillableHoursYear, 2) : 0;
  const dayRate = roundDecimal(minHourlyRate * 8, 2);
  const weeklyRetainer = roundDecimal(minHourlyRate * billableHoursPerWeek, 2);
  const monthlyRetainer = roundDecimal(totalRevenueNeeded / 12, 2);

  return {
    targetNetIncome,
    requiredGrossIncome,
    totalRevenueNeeded,
    workingWeeks,
    totalBillableHoursYear,
    minHourlyRate,
    dayRate,
    weeklyRetainer,
    monthlyRetainer,
  };
}

export interface RetainerItem {
  id: string;
  clientName: string;
  planTier: string;
  amount: number;
  frequency: 'MONTHLY' | 'QUARTERLY' | 'ANNUAL';
  startDate: string;
  status: 'ACTIVE' | 'PAUSED';
}

export function calculateSubscriptionPlanner(retainers: RetainerItem[]) {
  const activeRetainers = retainers.filter((r) => r.status === 'ACTIVE');

  const mrr = activeRetainers.reduce((sum, r) => {
    if (r.frequency === 'MONTHLY') return sum + r.amount;
    if (r.frequency === 'QUARTERLY') return sum + r.amount / 3;
    if (r.frequency === 'ANNUAL') return sum + r.amount / 12;
    return sum;
  }, 0);

  const arr = mrr * 12;

  return {
    totalRetainersCount: retainers.length,
    activeCount: activeRetainers.length,
    pausedCount: retainers.length - activeRetainers.length,
    mrr: roundDecimal(mrr, 2),
    arr: roundDecimal(arr, 2),
  };
}
