import { FAQItem } from '../types';

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'GST',
    question: 'What is the main difference between GST and VAT?',
    answer: 'Both GST (Goods and Services Tax) and VAT (Value Added Tax) are multi-stage, destination-based consumption taxes where registered businesses collect tax on sales and claim Input Tax Credits on business purchases. Their mathematical value-added mechanics are identical, but GST was designed from inception to cover goods and services uniformly—and in federal countries like India and Canada it operates as a dual central + state tax—whereas VAT in Europe, the UK, and GCC countries is typically administered at a single national level.'
  },
  {
    id: 'faq-2',
    category: 'GST',
    question: 'How do CGST, SGST, and IGST work in India?',
    answer: 'India operates a dual GST structure. For an intra-state supply (where the supplier location and the buyer’s Place of Supply are in the same state), total GST is split equally 50/50 between Central GST (CGST) and State GST (SGST)—for example, an 18% rate splits into 9% CGST + 9% SGST. For an inter-state supply (different states) or an import, Integrated GST (IGST) is levied at the full 18% rate.'
  },
  {
    id: 'faq-3',
    category: 'GST',
    question: 'When is GST registration mandatory in India for freelancers and businesses?',
    answer: 'For exclusive suppliers of physical goods in most Indian states, GST registration becomes mandatory once Aggregate Annual Turnover exceeds ₹40 Lakh. For service providers (including freelancers, IT agencies, and consultants) or mixed suppliers of goods and services, the threshold is ₹20 Lakh (₹10 Lakh in special category states). Registration is also required immediately for certain notified categories such as inter-state suppliers of goods or taxpayers liable under Reverse Charge.'
  },
  {
    id: 'faq-4',
    category: 'GST',
    question: 'What is the difference between GSTR-1 and GSTR-3B?',
    answer: 'GSTR-1 is an invoice-level statement of outward sales (due on the 11th of the next month for monthly filers) with no tax payment involved; filing it populates your B2B customers’ GSTR-2B credit statements. GSTR-3B is a summary return (due on the 20th of the next month) where you declare consolidated sales, claim eligible Input Tax Credit from GSTR-2B, and discharge your net tax payable via credit and cash ledgers.'
  },
  {
    id: 'faq-5',
    category: 'GST',
    question: 'Can Indian freelancers export services at 0% GST?',
    answer: 'Yes. Exporting services to clients located outside India where payment is received in convertible foreign exchange qualifies as a Zero-Rated Supply under the IGST Act. Once GST-registered, you can file a free online Letter of Undertaking (Form GST RFD-11 / LUT) every financial year and bill overseas clients at 0% IGST while remaining eligible to claim Input Tax Credit refunds on qualifying business input services.'
  },
  {
    id: 'faq-6',
    category: 'VAT',
    question: 'What is the UK VAT registration threshold and Making Tax Digital (MTD) rule?',
    answer: 'In the United Kingdom, businesses must register for VAT with HMRC if their rolling 12-month VAT-taxable turnover exceeds £90,000 (or is expected to exceed £90,000 within the next 30 days alone). All UK VAT-registered entities must maintain digital accounting records and file quarterly VAT returns electronically via HMRC-recognized Making Tax Digital (MTD) API software.'
  },
  {
    id: 'faq-7',
    category: 'VAT',
    question: 'How does the EU One-Stop-Shop (OSS) work for non-EU SaaS and digital sellers?',
    answer: 'Under the Non-Union OSS scheme, businesses established outside the European Union that sell B2C digital products or SaaS to European consumers can register in a single EU Member State of Identification (such as Ireland or the Netherlands). Instead of registering separately in all 27 EU countries, the seller submits one consolidated quarterly OSS VAT return and payment, which the tax authority distributes to each destination country.'
  },
  {
    id: 'faq-8',
    category: 'VAT',
    question: 'When does the Reverse Charge Mechanism (RCM) apply on cross-border invoices?',
    answer: 'Under Reverse Charge, the obligation to calculate and remit indirect tax shifts from the seller to the registered business buyer. It applies broadly on cross-border B2B services into the EU, UK, UAE, and India (Import of Services)—meaning the overseas vendor invoices at 0% VAT/GST with a Reverse Charge notice, and the local B2B buyer self-assesses the tax on their own return.'
  },
  {
    id: 'faq-9',
    category: 'Sales Tax',
    question: 'Why does the United States not have a national GST or VAT?',
    answer: 'Under the US Constitution, general consumption tax powers belong to individual state governments. As a result, 45 states plus Washington, D.C. and more than 11,000 counties, cities, and special districts administer independent State and Local Sales and Use Taxes, while five states (Alaska, Delaware, Montana, New Hampshire, and Oregon) have no statewide sales tax.'
  },
  {
    id: 'faq-10',
    category: 'Sales Tax',
    question: 'What is Economic Nexus under South Dakota v. Wayfair?',
    answer: 'Following the 2018 US Supreme Court Wayfair ruling, states can require out-of-state and international sellers with zero physical presence to register and collect sales tax once their annual sales into that state cross statutory Economic Nexus thresholds—most commonly $100,000 in sales (or $500,000 in larger states like California, Texas, and New York).'
  },
  {
    id: 'faq-11',
    category: 'Sales Tax',
    question: 'Do Shopify or WooCommerce collect and remit US sales tax automatically like Amazon?',
    answer: 'No. Amazon, Etsy, eBay, and Walmart are legally classified as Marketplace Facilitators and must collect and remit sales tax on orders placed through their platforms. Shopify and WooCommerce are software tools, not marketplace facilitators—merchants remain 100% responsible for registering for state permits, configuring checkout collection, and filing state sales tax returns on direct-store orders.'
  },
  {
    id: 'faq-12',
    category: 'Calculators',
    question: 'What is the difference between tax-inclusive and tax-exclusive pricing?',
    answer: 'Tax-exclusive pricing means the quoted figure is the net base amount and tax is added on top (for example, $100 + 10% tax = $110 total). Tax-inclusive pricing means the quoted gross figure already includes the tax component (for example, $110 inclusive of 10% tax equals $100.00 net base + $10.00 tax). Our calculators let you switch between both modes with one click.'
  },
  {
    id: 'faq-13',
    category: 'Calculators',
    question: 'How do I accurately calculate reverse GST or VAT from a gross total?',
    answer: 'Divide the gross tax-inclusive amount by (1 + Tax Rate / 100) to find the exact net base price, then subtract the net price from the gross price to get the tax component. For example, for ₹1,180 inclusive of 18% GST: Net = ₹1,180 / 1.18 = ₹1,000.00, and GST = ₹1,180 - ₹1,000 = ₹180.00. Never multiply the gross price directly by 18%, which overstates the tax.'
  },
  {
    id: 'faq-14',
    category: 'Invoicing',
    question: 'What are HSN and SAC codes and when are they mandatory on invoices?',
    answer: 'HSN (Harmonized System of Nomenclature) is an international numerical code classifying physical goods, while SAC (Services Accounting Code, beginning with 99) classifies services under Indian GST. Businesses with previous-year turnover up to ₹5 Crore must display at least 4-digit HSN/SAC codes on B2B invoices, and businesses above ₹5 Crore must print 6-digit codes on both B2B and B2C invoices.'
  },
  {
    id: 'faq-15',
    category: 'Invoicing',
    question: 'What makes a B2B tax invoice legally valid for Input Tax Credit?',
    answer: 'A valid B2B tax invoice must display the title "Tax Invoice", a unique sequential invoice number, issue date, supplier legal name and Tax ID (GSTIN/VAT/TRN), buyer legal name and Tax ID, Place of Supply, itemized descriptions with HSN/SAC codes, pre-tax unit prices, itemized tax rates and split tax amounts (CGST/SGST/IGST or VAT), and the grand total.'
  },
  {
    id: 'faq-16',
    category: 'Invoicing',
    question: 'How should I fix an error on an invoice that was already issued and reported?',
    answer: 'Never delete or silently overwrite an already-reported tax invoice, as sequence gaps trigger audit inquiries. Instead, issue a sequentially numbered Credit Note (to reduce taxable value/tax for discounts, returns, or overbilling) or Debit Note (to increase value/tax) explicitly referencing the original invoice number and date.'
  },
  {
    id: 'faq-17',
    category: 'Compliance',
    question: 'How does AITemplate.in protect my invoice and business data?',
    answer: 'AITemplate.in operates with a privacy-first local browser architecture for workspace invoices, customer ledgers, and calculator inputs. Your private invoicing records stay isolated in your browser storage rather than being sold or shared with third-party data brokers, and you can export or clear your workspace records at any time.'
  },
  {
    id: 'faq-18',
    category: 'Compliance',
    question: 'Does AITemplate.in provide legally binding tax advice or official government filings?',
    answer: 'No. AITemplate.in provides free educational guides, multi-jurisdiction tax calculators, and invoice formatting tools strictly for informational estimation and internal business management. Indirect tax statutes, slabs, and filing thresholds change periodically—always verify statutory returns on official revenue portals (such as GSTN, HMRC, IRS, ATO, or FTA) or with a licensed Chartered Accountant or CPA.'
  }
];
