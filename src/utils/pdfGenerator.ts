import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Business, Invoice } from '../types';

const formatPDFCurrency = (amount: number, currencyCode: string = 'USD'): string => {
  const symbolMap: Record<string, string> = {
    INR: 'Rs. ',
    USD: '$',
    EUR: 'EUR ',
    GBP: 'GBP ',
    JPY: 'JPY ',
    CAD: 'CA$',
    AUD: 'A$',
    SGD: 'S$',
    NZD: 'NZ$',
    AED: 'AED ',
    SAR: 'SAR ',
    CHF: 'CHF ',
  };
  const sym = symbolMap[currencyCode] || `${currencyCode} `;
  const num = Number(amount || 0);
  const formatted = num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${sym}${formatted}`;
};

export const generateInvoicePDF = (invoice: Invoice, business: Business): void => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  let currentY = 18;

  // Primary palette colors
  const primaryColor: [number, number, number] = [79, 70, 229]; // Indigo-600 #4f46e5
  const slate900: [number, number, number] = [15, 23, 42];
  const slate700: [number, number, number] = [51, 65, 85];
  const slate500: [number, number, number] = [100, 116, 139];
  const slate100: [number, number, number] = [241, 245, 249];

  // Header Left: Business Info
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...primaryColor);
  doc.text(business.name || 'Business Name', margin, currentY);

  currentY += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...slate700);

  const addressLines: string[] = [];
  if (business.legalName && business.legalName !== business.name) {
    addressLines.push(`Legal Name: ${business.legalName}`);
  }
  if (business.address?.street) addressLines.push(business.address.street);
  const cityStateZip = [business.address?.city, business.address?.state, business.address?.postalCode].filter(Boolean).join(', ');
  if (cityStateZip) addressLines.push(cityStateZip);
  if (business.address?.country) addressLines.push(business.address.country);
  if (business.taxNumber) {
    addressLines.push(`${business.taxType || 'TAX'} Reg No: ${business.taxNumber}`);
  }
  if (business.email) addressLines.push(`Email: ${business.email}`);

  addressLines.forEach((line) => {
    doc.text(line, margin, currentY);
    currentY += 4;
  });

  // Header Right: Invoice Badge & Details
  const rightX = pageWidth - margin;
  let rightY = 18;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...slate900);
  doc.text(`${invoice.taxType || 'STATUTORY'} TAX INVOICE`, rightX, rightY, { align: 'right' });

  rightY += 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...primaryColor);
  doc.text(invoice.invoiceNumber, rightX, rightY, { align: 'right' });

  rightY += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...slate700);

  doc.text(`Issue Date: ${invoice.issueDate || '-'}`, rightX, rightY, { align: 'right' });
  rightY += 4;
  doc.text(`Due Date: ${invoice.dueDate || '-'}`, rightX, rightY, { align: 'right' });
  rightY += 4;

  const statusStr = (invoice.status || 'DRAFT').toUpperCase();
  doc.setFont('helvetica', 'bold');
  if (statusStr === 'PAID') {
    doc.setTextColor(16, 185, 129); // Emerald
  } else if (statusStr === 'OVERDUE') {
    doc.setTextColor(225, 29, 72); // Rose
  } else {
    doc.setTextColor(...primaryColor);
  }
  doc.text(`Status: ${statusStr}`, rightX, rightY, { align: 'right' });

  // Divider Line
  currentY = Math.max(currentY, rightY) + 6;
  doc.setDrawColor(226, 232, 240); // Slate-200
  doc.setLineWidth(0.4);
  doc.line(margin, currentY, pageWidth - margin, currentY);
  currentY += 6;

  // Bill To & Statutory Rules Card Block
  const cardWidth = (pageWidth - margin * 2 - 6) / 2;
  const cardY = currentY;

  // Left Card: Billed To
  doc.setFillColor(...slate100);
  doc.roundedRect(margin, cardY, cardWidth, 34, 2, 2, 'F');
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...slate500);
  doc.text('BILLED TO CUSTOMER:', margin + 4, cardY + 6);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...slate900);
  doc.text(invoice.customerName || 'Client Name', margin + 4, cardY + 11);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...slate700);
  let custAddrY = cardY + 16;
  const custAddr = typeof invoice.customerAddress === 'string' ? invoice.customerAddress : 'Client Registered Address';
  const custAddrLines = doc.splitTextToSize(custAddr, cardWidth - 8);
  custAddrLines.slice(0, 2).forEach((l: string) => {
    doc.text(l, margin + 4, custAddrY);
    custAddrY += 3.8;
  });

  if (invoice.customerTaxNumber) {
    doc.setFont('helvetica', 'bold');
    doc.text(`Tax ID: ${invoice.customerTaxNumber}`, margin + 4, cardY + 29);
  } else {
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...slate500);
    doc.text('Consumer / Unregistered B2C', margin + 4, cardY + 29);
  }

  // Right Card: Statutory Rules
  const rightCardX = margin + cardWidth + 6;
  doc.setFillColor(...slate100);
  doc.roundedRect(rightCardX, cardY, cardWidth, 34, 2, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...slate500);
  doc.text('STATUTORY COMPLIANCE & RULES:', rightCardX + 4, cardY + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...slate700);
  doc.text(`Currency: ${invoice.currency}`, rightCardX + 4, cardY + 12);
  
  if (invoice.currency !== business.currency && invoice.exchangeRate && invoice.exchangeRate !== 1) {
    doc.setFontSize(7);
    doc.setTextColor(...primaryColor);
    doc.text(`Rate: 1 ${invoice.currency} = ${invoice.exchangeRate.toFixed(4)} ${business.currency}`, rightCardX + 4, cardY + 16);
    doc.setFontSize(8);
    doc.setTextColor(...slate700);
    doc.text(`Reverse Charge: ${invoice.isReverseCharge ? 'Yes' : 'No'}`, rightCardX + 4, cardY + 21);
  } else {
    doc.text(`Reverse Charge: ${invoice.isReverseCharge ? 'Yes (Tax Payable by Recipient)' : 'No'}`, rightCardX + 4, cardY + 17);
  }
  
  if (invoice.isExportUnderLUT) {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text('* Export of Services under LUT without IGST', rightCardX + 4, cardY + 26);
  } else {
    doc.setTextColor(...slate700);
    doc.text(`Tax System: ${invoice.taxType || business.taxType}`, rightCardX + 4, cardY + 26);
  }

  currentY = cardY + 40;

  // Line Items Table with jspdf-autotable
  const tableData = invoice.items.map((item, index) => [
    (index + 1).toString(),
    item.description || 'Service/Product',
    item.hsnSacCode || '-',
    item.quantity.toString(),
    formatPDFCurrency(item.unitPrice, invoice.currency),
    `${item.taxRate}%`,
    formatPDFCurrency(item.lineTotal ?? item.quantity * item.unitPrice, invoice.currency),
  ]);

  autoTable(doc, {
    startY: currentY,
    head: [['#', 'Item Description', 'HSN / SAC', 'Qty', 'Unit Price', 'Tax %', 'Line Total']],
    body: tableData,
    margin: { left: margin, right: margin },
    theme: 'striped',
    headStyles: {
      fillColor: [30, 41, 59], // Slate-800
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
      halign: 'left',
      cellPadding: 3,
    },
    styles: {
      fontSize: 8,
      textColor: [15, 23, 42],
      cellPadding: 2.8,
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 10 },
      1: { cellWidth: 'auto' },
      2: { halign: 'center', cellWidth: 24, font: 'courier' },
      3: { halign: 'center', cellWidth: 14, fontStyle: 'bold' },
      4: { halign: 'right', cellWidth: 28 },
      5: { halign: 'center', cellWidth: 18, textColor: [109, 40, 217] }, // Purple-700
      6: { halign: 'right', cellWidth: 32, fontStyle: 'bold' },
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },
  });

  // Calculate position after table
  // @ts-ignore
  currentY = (doc as any).lastAutoTable ? (doc as any).lastAutoTable.finalY + 8 : currentY + 60;

  // Avoid page overflow if near bottom
  if (currentY > pageHeight - 65) {
    doc.addPage();
    currentY = 20;
  }

  // Bottom Section: Payment/Bank Details (Left) + Calculation Tally (Right)
  const bottomSectionY = currentY;
  const leftColWidth = (pageWidth - margin * 2) * 0.52;
  const rightColX = margin + leftColWidth + 6;
  const rightColWidth = (pageWidth - margin * 2) - leftColWidth - 6;

  // Left Side: Wire Transfer & Notes
  if (business.bankDetails) {
    doc.setFillColor(...slate100);
    doc.roundedRect(margin, bottomSectionY, leftColWidth, 28, 2, 2, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...slate900);
    doc.text('WIRE TRANSFER & PAYMENT INSTRUCTIONS:', margin + 4, bottomSectionY + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...slate700);
    doc.text(`Bank Name: ${business.bankDetails.bankName || '-'}`, margin + 4, bottomSectionY + 11);
    doc.text(`Account Name: ${business.bankDetails.accountName || '-'}`, margin + 4, bottomSectionY + 15);
    doc.text(`Account / IBAN: ${business.bankDetails.accountNumber || '-'}`, margin + 4, bottomSectionY + 19);
    if (business.bankDetails.ifscOrSwift) {
      doc.text(`SWIFT / IFSC: ${business.bankDetails.ifscOrSwift}`, margin + 4, bottomSectionY + 23);
    }
  }

  if (invoice.notes) {
    const notesY = business.bankDetails ? bottomSectionY + 32 : bottomSectionY;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...slate700);
    doc.text('Notes / Instructions:', margin, notesY);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...slate500);
    const noteLines = doc.splitTextToSize(invoice.notes, leftColWidth);
    doc.text(noteLines.slice(0, 3), margin, notesY + 4);
  }

  // Right Side: Financial Calculation Tally
  let tallyY = bottomSectionY + 2;

  // Subtotal
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...slate700);
  doc.text('Taxable Subtotal:', rightColX, tallyY);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...slate900);
  doc.text(formatPDFCurrency(invoice.subTotal ?? invoice.subtotal ?? 0, invoice.currency), pageWidth - margin, tallyY, { align: 'right' });
  tallyY += 5;

  // Tax Total
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(109, 40, 217); // Purple
  doc.text(`Total Statutory ${invoice.taxType || 'TAX'}:`, rightColX, tallyY);
  doc.setFont('helvetica', 'bold');
  doc.text(formatPDFCurrency(invoice.totalTax ?? invoice.taxTotal ?? 0, invoice.currency), pageWidth - margin, tallyY, { align: 'right' });
  tallyY += 5;

  // CGST / SGST split if applicable (India)
  const totalTaxVal = invoice.totalTax ?? invoice.taxTotal ?? 0;
  if (business.country === 'IN' && !invoice.isExportUnderLUT && totalTaxVal > 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...slate500);
    doc.text('  • CGST (50%):', rightColX, tallyY);
    doc.text(formatPDFCurrency(totalTaxVal / 2, invoice.currency), pageWidth - margin, tallyY, { align: 'right' });
    tallyY += 4;
    doc.text('  • SGST (50%):', rightColX, tallyY);
    doc.text(formatPDFCurrency(totalTaxVal / 2, invoice.currency), pageWidth - margin, tallyY, { align: 'right' });
    tallyY += 5;
  }

  // Shipping Fee if any
  if (invoice.shippingFee && invoice.shippingFee > 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...slate700);
    doc.text('Shipping / Freight:', rightColX, tallyY);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...slate900);
    doc.text(formatPDFCurrency(invoice.shippingFee, invoice.currency), pageWidth - margin, tallyY, { align: 'right' });
    tallyY += 5;
  }

  // Divider
  doc.setDrawColor(226, 232, 240);
  doc.line(rightColX, tallyY, pageWidth - margin, tallyY);
  tallyY += 5;

  // Grand Total
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...primaryColor);
  doc.text('Total Amount Payable:', rightColX, tallyY);
  doc.text(formatPDFCurrency(invoice.grandTotal, invoice.currency), pageWidth - margin, tallyY, { align: 'right' });
  tallyY += 6;

  // Amount Paid if any
  if (invoice.amountPaid > 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(16, 185, 129); // Emerald
    doc.text('Amount Paid:', rightColX, tallyY);
    doc.setFont('helvetica', 'bold');
    doc.text(`-${formatPDFCurrency(invoice.amountPaid, invoice.currency)}`, pageWidth - margin, tallyY, { align: 'right' });
    tallyY += 5;
  }

  // Balance Due if any
  if (invoice.balanceDue > 0) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(180, 83, 9); // Amber-700
    doc.text('Balance Due:', rightColX, tallyY);
    doc.text(formatPDFCurrency(invoice.balanceDue, invoice.currency), pageWidth - margin, tallyY, { align: 'right' });
    tallyY += 5;
  }

  // Base Currency Equivalent in PDF for international cross-border invoices
  if (invoice.currency !== business.currency && invoice.exchangeRate && invoice.exchangeRate !== 1) {
    tallyY += 2;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.5);
    doc.setTextColor(...slate500);
    const baseTotal = invoice.grandTotal * invoice.exchangeRate;
    doc.text(`Eqv: ${formatPDFCurrency(baseTotal, business.currency)} (${business.currency} Base @ ${invoice.exchangeRate.toFixed(2)})`, rightColX, tallyY);
    tallyY += 4;
  }

  // Terms & Conditions (if present)
  let footerTermsY = Math.max(tallyY + 6, business.bankDetails ? bottomSectionY + 44 : bottomSectionY + 20);
  if (invoice.terms) {
    if (footerTermsY > pageHeight - 35) {
      doc.addPage();
      footerTermsY = 20;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...slate700);
    doc.text('Terms & Statutory Invoicing Conditions:', margin, footerTermsY);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...slate500);
    const termLines = doc.splitTextToSize(invoice.terms, pageWidth - margin * 2);
    doc.text(termLines.slice(0, 4), margin, footerTermsY + 4);
    footerTermsY += 12;
  }

  // Bottom Compliance Stamp on all pages
  const totalPages = (doc.internal as any).getNumberOfPages ? (doc.internal as any).getNumberOfPages() : 1;
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...slate500);
    doc.text(
      `Generated via AITemplate.in Compliance Engine • ${invoice.taxType || 'Statutory'} Electronic Tax Document`,
      margin,
      pageHeight - 8
    );
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 8, { align: 'right' });
  }

  // Download PDF
  const safeFilename = `Invoice-${invoice.invoiceNumber.replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf`;
  doc.save(safeFilename);
};

export interface TaxReportPDFData {
  period: string;
  totalTaxableSales: number;
  totalOutputTax: number;
  totalGrossRevenue: number;
  totalExpenses: number;
  totalInputTaxCredit: number;
  netTaxLiability: number;
  excessCredit: number;
  invoicesCount: number;
  expensesCount: number;
}

export const generateTaxReportPDF = (data: TaxReportPDFData, business: Business): void => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  let currentY = 18;

  const primaryColor: [number, number, number] = [79, 70, 229]; // #4f46e5
  const slate900: [number, number, number] = [15, 23, 42];
  const slate700: [number, number, number] = [51, 65, 85];
  const slate500: [number, number, number] = [100, 116, 139];
  const slate100: [number, number, number] = [241, 245, 249];

  // Header Left: Business Info
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...primaryColor);
  doc.text(business.name || 'Business Entity', margin, currentY);

  currentY += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...slate700);
  if (business.taxNumber) {
    doc.text(`${business.taxType || 'TAX'} Reg No: ${business.taxNumber}`, margin, currentY);
    currentY += 4;
  }
  doc.text(`Jurisdiction: ${business.country} • Currency: ${business.currency}`, margin, currentY);
  currentY += 4;

  // Header Right: Report Title
  const rightX = pageWidth - margin;
  let rightY = 18;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...slate900);
  doc.text(`STATUTORY ${business.taxType} TAX REPORT`, rightX, rightY, { align: 'right' });

  rightY += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...slate500);
  doc.text(`Filing Period: ${data.period}`, rightX, rightY, { align: 'right' });
  rightY += 4;
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, rightX, rightY, { align: 'right' });

  // Divider
  currentY = Math.max(currentY, rightY) + 6;
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.4);
  doc.line(margin, currentY, pageWidth - margin, currentY);
  currentY += 8;

  // Executive Summary Cards
  const colW = (pageWidth - margin * 2 - 8) / 3;

  // Card 1: Output Tax
  doc.setFillColor(245, 243, 255); // Purple-50
  doc.roundedRect(margin, currentY, colW, 28, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(109, 40, 217); // Purple-700
  doc.text('1. OUTPUT TAX COLLECTED', margin + 3, currentY + 6);
  doc.setFontSize(12);
  doc.text(formatPDFCurrency(data.totalOutputTax, business.currency), margin + 3, currentY + 14);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...slate500);
  doc.text(`From ${data.invoicesCount} taxable invoices`, margin + 3, currentY + 22);

  // Card 2: Input Tax Credit
  const card2X = margin + colW + 4;
  doc.setFillColor(236, 253, 245); // Emerald-50
  doc.roundedRect(card2X, currentY, colW, 28, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(4, 120, 87); // Emerald-700
  doc.text('2. ELIGIBLE ITC OFFSET', card2X + 3, currentY + 6);
  doc.setFontSize(12);
  doc.text(`-${formatPDFCurrency(data.totalInputTaxCredit, business.currency)}`, card2X + 3, currentY + 14);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...slate500);
  doc.text(`From ${data.expensesCount} business expenses`, card2X + 3, currentY + 22);

  // Card 3: Net Payable
  const card3X = margin + (colW + 4) * 2;
  doc.setFillColor(238, 242, 255); // Indigo-50
  doc.roundedRect(card3X, currentY, colW, 28, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...primaryColor);
  doc.text('3. NET TREASURY PAYABLE', card3X + 3, currentY + 6);
  doc.setFontSize(12);
  doc.text(formatPDFCurrency(data.netTaxLiability, business.currency), card3X + 3, currentY + 14);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...slate500);
  doc.text(data.excessCredit > 0 ? `Excess credit: ${formatPDFCurrency(data.excessCredit, business.currency)}` : 'Net statutory liability', card3X + 3, currentY + 22);

  currentY += 36;

  // Breakdown Table
  const tableRows = [
    ['Output Tax on Sales (Gross Supplies)', formatPDFCurrency(data.totalGrossRevenue, business.currency)],
    ['Net Taxable Base Value (Pre-tax Sales)', formatPDFCurrency(data.totalTaxableSales, business.currency)],
    ['Total Statutory Output Tax Assessed', formatPDFCurrency(data.totalOutputTax, business.currency)],
    ['Total Business Expenditures (Pre-tax Purchases)', formatPDFCurrency(data.totalExpenses, business.currency)],
    ['Verified Eligible Input Tax Credit (ITC Offset)', `-${formatPDFCurrency(data.totalInputTaxCredit, business.currency)}`],
    ['NET STATUTORY TAX LIABILITY PAYABLE', formatPDFCurrency(data.netTaxLiability, business.currency)],
    ['Excess Input Tax Credit Available for Carry-Forward', formatPDFCurrency(data.excessCredit, business.currency)],
  ];

  autoTable(doc, {
    startY: currentY,
    head: [['Statutory Reconciliation Metric', 'Amount (' + business.currency + ')']],
    body: tableRows,
    margin: { left: margin, right: margin },
    theme: 'grid',
    headStyles: {
      fillColor: [30, 41, 59],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8.5,
    },
    styles: {
      fontSize: 8,
      textColor: [15, 23, 42],
      cellPadding: 3.5,
    },
    columnStyles: {
      0: { cellWidth: 'auto' },
      1: { halign: 'right', cellWidth: 50, fontStyle: 'bold' },
    },
  });

  // @ts-ignore
  currentY = (doc as any).lastAutoTable ? (doc as any).lastAutoTable.finalY + 12 : currentY + 60;

  // Statutory Notice Box
  doc.setFillColor(...slate100);
  doc.roundedRect(margin, currentY, pageWidth - margin * 2, 24, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...slate900);
  doc.text('COMPLIANCE & AUDIT RECONCILIATION NOTICE:', margin + 4, currentY + 6);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...slate700);
  doc.text(
    `This report provides a statutory computation of ${business.taxType} obligations based on verified electronic ledger records. Input Tax Credits are calculated under statutory deduction rules and cross-matched against recorded vendor invoices.`,
    margin + 4,
    currentY + 11,
    { maxWidth: pageWidth - margin * 2 - 8 }
  );

  // Footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...slate500);
  doc.text(
    `Generated by AITemplate.in Compliance Engine • ${business.name} • Page 1 of 1`,
    margin,
    pageHeight - 8
  );

  doc.save(`Tax_Report_${business.name.replace(/\s+/g, '_')}_${data.period}.pdf`);
};

export const generateCustomerStatementPDF = (
  customer: any,
  customerInvoices: Invoice[],
  business: Business
): void => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  let currentY = 18;

  const primaryColor: [number, number, number] = [79, 70, 229];
  const slate900: [number, number, number] = [15, 23, 42];
  const slate700: [number, number, number] = [51, 65, 85];
  const slate500: [number, number, number] = [100, 116, 139];
  const slate100: [number, number, number] = [241, 245, 249];

  // Header Left: Business
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...primaryColor);
  doc.text(business.name || 'Business Entity', margin, currentY);

  currentY += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...slate700);
  if (business.taxNumber) {
    doc.text(`${business.taxType || 'TAX'} Reg: ${business.taxNumber}`, margin, currentY);
    currentY += 4;
  }
  if (business.email) {
    doc.text(`Email: ${business.email}`, margin, currentY);
    currentY += 4;
  }

  // Header Right: Statement Info
  const rightX = pageWidth - margin;
  let rightY = 18;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...slate900);
  doc.text('STATEMENT OF ACCOUNT', rightX, rightY, { align: 'right' });
  rightY += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...slate500);
  doc.text(`Statement Date: ${new Date().toLocaleDateString()}`, rightX, rightY, { align: 'right' });
  rightY += 4;
  doc.text(`Customer ID: ${customer.id || '-'}`, rightX, rightY, { align: 'right' });

  // Divider
  currentY = Math.max(currentY, rightY) + 6;
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, currentY, pageWidth - margin, currentY);
  currentY += 6;

  // Customer Card
  doc.setFillColor(...slate100);
  doc.roundedRect(margin, currentY, pageWidth - margin * 2, 26, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...slate500);
  doc.text('STATEMENT ISSUED TO:', margin + 4, currentY + 6);
  doc.setFontSize(11);
  doc.setTextColor(...slate900);
  doc.text(customer.name || 'Customer', margin + 4, currentY + 12);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...slate700);
  const custEmailPhone = [customer.email, customer.phone, customer.taxNumber ? `Tax ID: ${customer.taxNumber}` : null]
    .filter(Boolean)
    .join(' • ');
  doc.text(custEmailPhone, margin + 4, currentY + 18);
  currentY += 34;

  // Statement Invoices Table
  const totalBilled = customerInvoices.reduce((s, i) => s + i.grandTotal, 0);
  const totalPaid = customerInvoices.reduce((s, i) => s + (i.amountPaid || 0), 0);
  const totalOutstanding = customerInvoices.reduce((s, i) => s + (i.balanceDue || 0), 0);

  const tableData = customerInvoices.map((inv) => [
    inv.invoiceNumber,
    inv.issueDate || '-',
    inv.dueDate || '-',
    inv.status,
    formatPDFCurrency(inv.grandTotal, inv.currency),
    formatPDFCurrency(inv.amountPaid || 0, inv.currency),
    formatPDFCurrency(inv.balanceDue || 0, inv.currency),
  ]);

  autoTable(doc, {
    startY: currentY,
    head: [['Invoice #', 'Issue Date', 'Due Date', 'Status', 'Total Invoiced', 'Paid', 'Balance Due']],
    body: tableData,
    margin: { left: margin, right: margin },
    theme: 'striped',
    headStyles: {
      fillColor: [30, 41, 59],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
    },
    styles: {
      fontSize: 7.5,
      cellPadding: 2.8,
    },
    columnStyles: {
      0: { fontStyle: 'bold', font: 'courier' },
      3: { fontStyle: 'bold' },
      4: { halign: 'right' },
      5: { halign: 'right', textColor: [4, 120, 87] },
      6: { halign: 'right', fontStyle: 'bold', textColor: [180, 83, 9] },
    },
  });

  // @ts-ignore
  currentY = (doc as any).lastAutoTable ? (doc as any).lastAutoTable.finalY + 8 : currentY + 60;

  // Summary Ledger Box
  const summaryBoxW = 80;
  const summaryBoxX = pageWidth - margin - summaryBoxW;
  doc.setFillColor(...slate100);
  doc.roundedRect(summaryBoxX, currentY, summaryBoxW, 26, 2, 2, 'F');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...slate700);
  doc.text('Total Invoiced:', summaryBoxX + 4, currentY + 6);
  doc.text(formatPDFCurrency(totalBilled, business.currency), pageWidth - margin - 4, currentY + 6, { align: 'right' });

  doc.text('Total Payments Received:', summaryBoxX + 4, currentY + 12);
  doc.setTextColor(4, 120, 87);
  doc.text(`-${formatPDFCurrency(totalPaid, business.currency)}`, pageWidth - margin - 4, currentY + 12, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(180, 83, 9);
  doc.text('Net Balance Outstanding:', summaryBoxX + 4, currentY + 20);
  doc.text(formatPDFCurrency(totalOutstanding, business.currency), pageWidth - margin - 4, currentY + 20, { align: 'right' });

  doc.save(`Statement_${customer.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`);
};
