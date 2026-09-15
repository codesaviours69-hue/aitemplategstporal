import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Business, Invoice } from '../types';
import { formatCurrency } from './currencies';

export interface EWayBillData {
  ewayBillNo: string;
  generatedDate: string;
  validUntil: string;
  supplyType: 'OUTWARD_SUPPLY' | 'INWARD_SUPPLY' | 'EXPORT' | 'JOB_WORK';
  subType: 'SUPPLY' | 'EXPORT' | 'JOB_WORK' | 'LINE_SALES' | 'RECIPIENT_NOT_KNOWN';
  docType: 'TAX_INVOICE' | 'DELIVERY_CHALLAN' | 'BILL_OF_ENTRY' | 'BILL_OF_SUPPLY';
  docNo: string;
  docDate: string;
  // From (Consignor)
  fromGstin: string;
  fromName: string;
  fromAddress: string;
  fromState: string;
  fromPincode: string;
  // To (Consignee)
  toGstin: string;
  toName: string;
  toAddress: string;
  toState: string;
  toPincode: string;
  // Item Details
  hsnCode: string;
  goodsDescription: string;
  totalValue: number;
  taxableValue: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalTax: number;
  grandTotal: number;
  // Part B - Transporter & Vehicle
  transporterId: string;
  transporterName: string;
  transportMode: 'ROAD' | 'RAIL' | 'AIR' | 'SHIP';
  vehicleType: 'REGULAR' | 'OVER_DIMENSIONAL_CARGO';
  vehicleNo: string;
  transDocNo: string;
  approxDistanceKm: number;
}

export function generateEWayBillNumber(): string {
  // 12-digit standard e-way bill number format: e.g. 2410 9832 7619
  const prefix = '2410';
  const random8 = Math.floor(10000000 + Math.random() * 90000000).toString();
  return `${prefix}${random8}`;
}

export function calculateEWayBillValidity(distanceKm: number, isODC: boolean = false): {
  days: number;
  validUntilDate: string;
} {
  // Statutory rule: 1 day per 200 km for regular cargo; 1 day per 20 km for ODC
  const ratePerDay = isODC ? 20 : 200;
  const days = Math.max(1, Math.ceil(distanceKm / ratePerDay));
  const validUntil = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  return {
    days,
    validUntilDate: validUntil.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
}

export function generateEWayBillPDF(data: EWayBillData, business: Business): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 14;
  let currentY = 16;

  const primaryIndigo: [number, number, number] = [79, 70, 229];
  const darkSlate: [number, number, number] = [15, 23, 42];
  const midSlate: [number, number, number] = [71, 85, 105];
  const lightBg: [number, number, number] = [248, 250, 252];
  const borderSlate: [number, number, number] = [226, 232, 240];

  // Header Banner
  doc.setFillColor(...primaryIndigo);
  doc.roundedRect(margin, currentY, pageWidth - margin * 2, 22, 3, 3, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('STATUTORY E-WAY BILL SLIP', margin + 6, currentY + 9);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('Government Goods & Services Tax (GST) Inter/Intra-State Movement of Goods', margin + 6, currentY + 16);

  // E-Way Bill Number Right Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(`E-Way Bill No: ${data.ewayBillNo}`, pageWidth - margin - 6, currentY + 9, { align: 'right' });
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${data.generatedDate}`, pageWidth - margin - 6, currentY + 16, { align: 'right' });

  currentY += 28;

  // Validity Banner
  doc.setFillColor(...lightBg);
  doc.setDrawColor(...borderSlate);
  doc.roundedRect(margin, currentY, pageWidth - margin * 2, 12, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...darkSlate);
  doc.text(`Valid From: ${data.generatedDate}`, margin + 4, currentY + 8);
  doc.setTextColor(...primaryIndigo);
  doc.text(`Valid Until: ${data.validUntil} (${data.approxDistanceKm} KMs)`, pageWidth - margin - 4, currentY + 8, {
    align: 'right',
  });

  currentY += 16;

  // PART A Header
  doc.setFillColor(241, 245, 249);
  doc.rect(margin, currentY, pageWidth - margin * 2, 7, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...darkSlate);
  doc.text('PART - A : CONSIGNMENT DETAILS', margin + 4, currentY + 5);

  currentY += 10;

  // Two column table: Consignor (From) & Consignee (To)
  const cardWidth = (pageWidth - margin * 2 - 6) / 2;

  // From Card
  doc.setDrawColor(...borderSlate);
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(margin, currentY, cardWidth, 38, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...primaryIndigo);
  doc.text('1. FROM (CONSIGNOR / DISPATCH)', margin + 4, currentY + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...darkSlate);
  doc.text(`GSTIN: ${data.fromGstin || 'URP / Not Registered'}`, margin + 4, currentY + 12);
  doc.text(`Legal Name: ${data.fromName}`, margin + 4, currentY + 17);
  doc.text(`Address: ${data.fromAddress.slice(0, 38)}`, margin + 4, currentY + 22);
  doc.text(`State: ${data.fromState} | PIN: ${data.fromPincode}`, margin + 4, currentY + 27);
  doc.text(`Dispatch From: ${data.fromState} [${data.fromPincode}]`, margin + 4, currentY + 32);

  // To Card
  const rightCardX = margin + cardWidth + 6;
  doc.roundedRect(rightCardX, currentY, cardWidth, 38, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...primaryIndigo);
  doc.text('2. TO (CONSIGNEE / SHIP TO)', rightCardX + 4, currentY + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...darkSlate);
  doc.text(`GSTIN: ${data.toGstin || 'URP / Not Registered'}`, rightCardX + 4, currentY + 12);
  doc.text(`Recipient: ${data.toName}`, rightCardX + 4, currentY + 17);
  doc.text(`Address: ${data.toAddress.slice(0, 38)}`, rightCardX + 4, currentY + 22);
  doc.text(`State: ${data.toState} | PIN: ${data.toPincode}`, rightCardX + 4, currentY + 27);
  doc.text(`Ship To: ${data.toState} [${data.toPincode}]`, rightCardX + 4, currentY + 32);

  currentY += 42;

  // Goods & Tax Value Summary Table
  autoTable(doc, {
    startY: currentY,
    margin: { left: margin, right: margin },
    theme: 'grid',
    headStyles: {
      fillColor: [241, 245, 249],
      textColor: [51, 65, 85],
      fontStyle: 'bold',
      fontSize: 7.5,
    },
    bodyStyles: {
      textColor: [15, 23, 42],
      fontSize: 7.5,
    },
    head: [
      [
        'Doc No & Date',
        'HSN Code',
        'Goods Description',
        'Taxable Value',
        'CGST + SGST',
        'IGST',
        'Total Invoice Value',
      ],
    ],
    body: [
      [
        `${data.docNo}\n${data.docDate}`,
        data.hsnCode || '—',
        data.goodsDescription.slice(0, 35),
        formatCurrency(data.taxableValue, business.currency),
        formatCurrency(data.cgstAmount + data.sgstAmount, business.currency),
        formatCurrency(data.igstAmount, business.currency),
        formatCurrency(data.grandTotal, business.currency),
      ],
    ],
  });

  currentY = (doc as any).lastAutoTable.finalY + 8;

  // PART B Header (Transporter & Vehicle)
  doc.setFillColor(241, 245, 249);
  doc.rect(margin, currentY, pageWidth - margin * 2, 7, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...darkSlate);
  doc.text('PART - B : VEHICLE & TRANSPORTATION DETAILS', margin + 4, currentY + 5);

  currentY += 10;

  autoTable(doc, {
    startY: currentY,
    margin: { left: margin, right: margin },
    theme: 'grid',
    headStyles: {
      fillColor: [248, 250, 252],
      textColor: [51, 65, 85],
      fontStyle: 'bold',
      fontSize: 7.5,
    },
    bodyStyles: {
      textColor: [15, 23, 42],
      fontSize: 7.5,
    },
    head: [
      [
        'Mode',
        'Vehicle / Reg No',
        'Transporter ID & Name',
        'Doc / LR No & Date',
        'Vehicle Type',
        'Distance',
      ],
    ],
    body: [
      [
        data.transportMode,
        data.vehicleNo || '—',
        `${data.transporterId || ''}\n${data.transporterName || 'Self Transport'}`,
        data.transDocNo || `LR-${Math.floor(100000 + Math.random() * 900000)}`,
        data.vehicleType === 'OVER_DIMENSIONAL_CARGO' ? 'ODC' : 'Regular Cargo',
        `${data.approxDistanceKm} KM`,
      ],
    ],
  });

  currentY = (doc as any).lastAutoTable.finalY + 12;

  // Official Verification QR & Barcode Simulation Banner
  doc.setDrawColor(...borderSlate);
  doc.setFillColor(...lightBg);
  doc.roundedRect(margin, currentY, pageWidth - margin * 2, 28, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...primaryIndigo);
  doc.text('Official GST Verification Code', margin + 6, currentY + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...midSlate);
  doc.text(
    `E-Way Bill verification token: EWB-${data.ewayBillNo}-${data.docNo}-${data.grandTotal}`,
    margin + 6,
    currentY + 13
  );
  doc.text(
    'Valid for transit inspection by GST Officer under Section 68 of CGST / SGST Act 2017.',
    margin + 6,
    currentY + 19
  );
  doc.text(
    'This is a computer-generated slip and does not require physical signatures.',
    margin + 6,
    currentY + 24
  );

  // Download PDF
  doc.save(`EWayBill_${data.ewayBillNo}_${data.docNo}.pdf`);
}
