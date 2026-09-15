import { Customer, Product, Business } from '../types';

/**
 * Downloads a text content as a .csv file
 */
export function downloadFile(filename: string, content: string, mimeType = 'text/csv;charset=utf-8;') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generate and trigger download for Customer CSV Import Template
 */
export function downloadCustomerCsvTemplate(business?: Business) {
  const currency = business?.currency || 'USD';
  const country = business?.country || 'US';

  const headers = [
    'Name',
    'Email',
    'Phone',
    'TaxNumber',
    'Currency',
    'Street',
    'City',
    'State',
    'PostalCode',
    'Country',
  ];

  const sampleRows = [
    [
      'Acme Global Corp',
      'billing@acmeglobal.com',
      '+1-5550192834',
      country === 'IN' ? '27AABCU9603R1ZM' : 'US-EIN-987654321',
      currency,
      '100 Innovation Way Suite 400',
      'San Francisco',
      'California',
      '94107',
      country,
    ],
    [
      'Nexus Interactive Ltd',
      'accounts@nexus-interactive.co',
      '+44-2079460912',
      country === 'IN' ? '29AAGCB2104P1Z2' : 'GB-VAT-998877665',
      currency,
      '45 St Mary Axe',
      'London',
      'Greater London',
      'EC3A 8EP',
      country === 'IN' ? 'India' : 'United Kingdom',
    ],
    [
      'Starlight Digital Media',
      'contact@starlightmedia.io',
      '+91-9876543210',
      country === 'IN' ? '07AAAAA0000A1Z5' : 'DE-VAT-123456789',
      currency,
      '12 Tech Park Avenue',
      'Bangalore',
      'Karnataka',
      '560001',
      'India',
    ],
  ];

  const csvRows = [
    headers.join(','),
    ...sampleRows.map((row) =>
      row
        .map((field) => {
          const stringVal = String(field || '');
          if (stringVal.includes(',') || stringVal.includes('"') || stringVal.includes('\n')) {
            return `"${stringVal.replace(/"/g, '""')}"`;
          }
          return stringVal;
        })
        .join(',')
    ),
  ];

  const csvContent = csvRows.join('\r\n');
  downloadFile(`customer_import_template_${country.toLowerCase()}.csv`, csvContent);
}

/**
 * Generate and trigger download for Products & Services CSV Import Template
 */
export function downloadProductCsvTemplate(business?: Business) {
  const headers = [
    'Name',
    'SKU',
    'HsnSacCode',
    'Type',
    'UnitPrice',
    'TaxRatePercent',
    'Description',
  ];

  const sampleRows = [
    [
      'Cloud Architecture & Consulting Service',
      'SKU-SRV-001',
      '998315',
      'SERVICE',
      '1500.00',
      '18',
      'Enterprise cloud infrastructure setup, auditing and migration services',
    ],
    [
      'Annual SaaS Platform License (10 Seats)',
      'SKU-LIC-002',
      '997331',
      'SERVICE',
      '4999.00',
      '18',
      'Full suite enterprise license with 24/7 dedicated support',
    ],
    [
      'Industrial IoT Sensor Hardware Unit',
      'SKU-HW-103',
      '847130',
      'GOODS',
      '249.50',
      '12',
      'Smart sensor telemetry beacon with wireless gateway module',
    ],
    [
      'Quarterly Tax & Compliance Retainer',
      'SKU-TAX-004',
      '998222',
      'SERVICE',
      '850.00',
      '18',
      'Statutory indirect tax filing, audit preparation, and reporting',
    ],
  ];

  const csvRows = [
    headers.join(','),
    ...sampleRows.map((row) =>
      row
        .map((field) => {
          const stringVal = String(field || '');
          if (stringVal.includes(',') || stringVal.includes('"') || stringVal.includes('\n')) {
            return `"${stringVal.replace(/"/g, '""')}"`;
          }
          return stringVal;
        })
        .join(',')
    ),
  ];

  const csvContent = csvRows.join('\r\n');
  downloadFile('product_catalog_import_template.csv', csvContent);
}

/**
 * Helper to parse a line of CSV respecting quotes
 */
function parseCsvLine(text: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"' && inQuotes && nextChar === '"') {
      current += '"';
      i++; // skip escaped quote
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

/**
 * Parse Customer CSV content
 */
export function parseCustomersCSV(csvText: string, businessId: string, defaultCurrency: string, defaultCountry: string): {
  success: boolean;
  customers: Customer[];
  errors: string[];
} {
  const lines = csvText.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) {
    return { success: false, customers: [], errors: ['CSV file is empty or missing headers'] };
  }

  const rawHeaders = parseCsvLine(lines[0]).map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  const customers: Customer[] = [];
  const errors: string[] = [];

  // Map header indexes
  const nameIdx = rawHeaders.findIndex((h) => h.includes('name'));
  const emailIdx = rawHeaders.findIndex((h) => h.includes('email'));
  const phoneIdx = rawHeaders.findIndex((h) => h.includes('phone') || h.includes('mobile'));
  const taxIdx = rawHeaders.findIndex((h) => h.includes('tax') || h.includes('gst') || h.includes('vat'));
  const currIdx = rawHeaders.findIndex((h) => h.includes('curr'));
  const streetIdx = rawHeaders.findIndex((h) => h.includes('street') || h.includes('address'));
  const cityIdx = rawHeaders.findIndex((h) => h.includes('city'));
  const stateIdx = rawHeaders.findIndex((h) => h.includes('state') || h.includes('province'));
  const zipIdx = rawHeaders.findIndex((h) => h.includes('postal') || h.includes('zip') || h.includes('pin'));
  const countryIdx = rawHeaders.findIndex((h) => h.includes('country'));

  if (nameIdx === -1) {
    return { success: false, customers: [], errors: ['Missing required "Name" column header'] };
  }

  for (let i = 1; i < lines.length; i++) {
    const row = parseCsvLine(lines[i]);
    if (row.length === 0 || row.every((c) => c === '')) continue;

    const rowNum = i + 1;
    const name = nameIdx !== -1 ? row[nameIdx] : '';
    const email = emailIdx !== -1 ? row[emailIdx] : '';

    if (!name) {
      errors.push(`Row ${rowNum}: Customer Name is required.`);
      continue;
    }

    const customer: Customer = {
      id: `cust-import-${Date.now()}-${i}`,
      businessId,
      name,
      email: email || `${name.toLowerCase().replace(/[^a-z0-9]/g, '')}@example.com`,
      phone: phoneIdx !== -1 ? row[phoneIdx] || '' : '',
      taxNumber: taxIdx !== -1 ? row[taxIdx] || '' : '',
      currency: currIdx !== -1 && row[currIdx] ? row[currIdx].toUpperCase() : defaultCurrency,
      billingAddress: {
        street: streetIdx !== -1 ? row[streetIdx] || '' : '',
        city: cityIdx !== -1 ? row[cityIdx] || '' : '',
        state: stateIdx !== -1 ? row[stateIdx] || '' : '',
        postalCode: zipIdx !== -1 ? row[zipIdx] || '' : '',
        country: countryIdx !== -1 && row[countryIdx] ? row[countryIdx] : defaultCountry,
      },
      outstandingBalance: 0,
    };

    customers.push(customer);
  }

  return {
    success: customers.length > 0,
    customers,
    errors,
  };
}

/**
 * Parse Product Catalog CSV content
 */
export function parseProductsCSV(csvText: string, businessId: string, defaultTaxRate = 18): {
  success: boolean;
  products: Product[];
  errors: string[];
} {
  const lines = csvText.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) {
    return { success: false, products: [], errors: ['CSV file is empty or missing headers'] };
  }

  const rawHeaders = parseCsvLine(lines[0]).map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  const products: Product[] = [];
  const errors: string[] = [];

  const nameIdx = rawHeaders.findIndex((h) => h.includes('name') || h.includes('item') || h.includes('title'));
  const skuIdx = rawHeaders.findIndex((h) => h.includes('sku') || h.includes('code') && !h.includes('hsn'));
  const hsnIdx = rawHeaders.findIndex((h) => h.includes('hsn') || h.includes('sac'));
  const typeIdx = rawHeaders.findIndex((h) => h.includes('type'));
  const priceIdx = rawHeaders.findIndex((h) => h.includes('price') || h.includes('rate') && !h.includes('tax'));
  const taxIdx = rawHeaders.findIndex((h) => h.includes('tax') || h.includes('vat') || h.includes('gst'));
  const descIdx = rawHeaders.findIndex((h) => h.includes('desc'));

  if (nameIdx === -1) {
    return { success: false, products: [], errors: ['Missing required "Name" column header'] };
  }

  for (let i = 1; i < lines.length; i++) {
    const row = parseCsvLine(lines[i]);
    if (row.length === 0 || row.every((c) => c === '')) continue;

    const rowNum = i + 1;
    const name = nameIdx !== -1 ? row[nameIdx] : '';

    if (!name) {
      errors.push(`Row ${rowNum}: Item Name is required.`);
      continue;
    }

    const rawType = typeIdx !== -1 ? row[typeIdx].toUpperCase() : 'SERVICE';
    const type: 'GOODS' | 'SERVICE' = rawType.includes('GOOD') ? 'GOODS' : 'SERVICE';

    const rawPrice = priceIdx !== -1 ? parseFloat(row[priceIdx].replace(/[^0-9.-]/g, '')) : 100;
    const unitPrice = isNaN(rawPrice) || rawPrice < 0 ? 0 : rawPrice;

    const rawTax = taxIdx !== -1 ? parseFloat(row[taxIdx].replace(/[^0-9.-]/g, '')) : defaultTaxRate;
    const taxRate = isNaN(rawTax) ? defaultTaxRate : rawTax;

    const product: Product = {
      id: `prod-import-${Date.now()}-${i}`,
      businessId,
      name,
      sku: skuIdx !== -1 && row[skuIdx] ? row[skuIdx] : `SKU-${Math.floor(1000 + Math.random() * 9000)}`,
      hsnSacCode: hsnIdx !== -1 ? row[hsnIdx] || '' : '',
      type,
      unitPrice,
      taxRate,
      description: descIdx !== -1 ? row[descIdx] || '' : '',
    };

    products.push(product);
  }

  return {
    success: products.length > 0,
    products,
    errors,
  };
}
