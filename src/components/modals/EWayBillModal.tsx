import React, { useState } from 'react';
import {
  X,
  Truck,
  FileText,
  Download,
  Calendar,
  MapPin,
  ShieldCheck,
  Printer,
  CheckCircle2,
  Navigation,
} from 'lucide-react';
import { Invoice, Business } from '../../types';
import { formatCurrency } from '../../utils/currencies';
import { useApp } from '../../context/AppContext';
import {
  EWayBillData,
  generateEWayBillNumber,
  calculateEWayBillValidity,
  generateEWayBillPDF,
} from '../../utils/ewayBillGenerator';

interface EWayBillModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: Invoice;
}

export const EWayBillModal: React.FC<EWayBillModalProps> = ({
  isOpen,
  onClose,
  invoice,
}) => {
  const { currentBusiness, showToast } = useApp();

  const [ewayBillNo] = useState<string>(generateEWayBillNumber());
  const [transporterName, setTransporterName] = useState<string>('Delhivery Logistics Pvt Ltd');
  const [transporterId, setTransporterId] = useState<string>('07AACCD1234F1Z5');
  const [vehicleNo, setVehicleNo] = useState<string>('GJ-01-AB-8421');
  const [transportMode, setTransportMode] = useState<'ROAD' | 'RAIL' | 'AIR' | 'SHIP'>('ROAD');
  const [vehicleType, setVehicleType] = useState<'REGULAR' | 'OVER_DIMENSIONAL_CARGO'>('REGULAR');
  const [approxDistanceKm, setApproxDistanceKm] = useState<number>(240);
  const [transDocNo, setTransDocNo] = useState<string>(`LR-${Math.floor(100000 + Math.random() * 900000)}`);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  if (!isOpen) return null;

  const validity = calculateEWayBillValidity(approxDistanceKm, vehicleType === 'OVER_DIMENSIONAL_CARGO');
  const generatedDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const taxableValue =
    invoice.subTotal ??
    invoice.subtotal ??
    (invoice.items ? invoice.items.reduce((s, it) => s + it.unitPrice * it.quantity, 0) : invoice.grandTotal * 0.85);

  const totalTax =
    invoice.totalTax ??
    invoice.taxTotal ??
    (invoice.items ? invoice.items.reduce((s, it) => s + (it.taxAmount || 0), 0) : invoice.grandTotal * 0.15);

  // Split tax estimation
  const isInterState = invoice.taxType === 'IGST' || (currentBusiness.country === 'IN' && invoice.customerAddress?.state && invoice.customerAddress.state !== currentBusiness.address?.state);
  const igstAmount = isInterState ? totalTax : 0;
  const cgstAmount = isInterState ? 0 : totalTax / 2;
  const sgstAmount = isInterState ? 0 : totalTax / 2;

  const goodsDescription = invoice.items && invoice.items.length > 0
    ? invoice.items.map((i) => i.description).join(', ')
    : 'Commercial Cargo & Merchandise Supplies';

  const hsnCode = invoice.items && invoice.items[0]?.hsnSacCode ? invoice.items[0].hsnSacCode : '847130';

  const ewayBillData: EWayBillData = {
    ewayBillNo,
    generatedDate,
    validUntil: validity.validUntilDate,
    supplyType: 'OUTWARD_SUPPLY',
    subType: 'SUPPLY',
    docType: 'TAX_INVOICE',
    docNo: invoice.invoiceNumber,
    docDate: invoice.issueDate,
    fromGstin: currentBusiness.taxNumber || '24AABCU9603R1ZM',
    fromName: currentBusiness.legalName || currentBusiness.name,
    fromAddress: `${currentBusiness.address?.street || ''}, ${currentBusiness.address?.city || ''}`,
    fromState: currentBusiness.address?.state || 'Gujarat',
    fromPincode: currentBusiness.address?.postalCode || '380015',
    toGstin: invoice.customerTaxNumber || 'URP',
    toName: invoice.customerName,
    toAddress: typeof invoice.customerAddress === 'string' ? invoice.customerAddress : `${invoice.customerAddress?.street || ''}, ${invoice.customerAddress?.city || ''}`,
    toState: invoice.customerAddress?.state || 'Maharashtra',
    toPincode: invoice.customerAddress?.postalCode || '400001',
    hsnCode,
    goodsDescription,
    totalValue: invoice.grandTotal,
    taxableValue,
    cgstAmount,
    sgstAmount,
    igstAmount,
    totalTax,
    grandTotal: invoice.grandTotal,
    transporterId,
    transporterName,
    transportMode,
    vehicleType,
    vehicleNo,
    transDocNo,
    approxDistanceKm,
  };

  const handleDownloadPDF = () => {
    setIsGenerating(true);
    try {
      generateEWayBillPDF(ewayBillData, currentBusiness);
      showToast(`E-Way Bill ${ewayBillNo} PDF generated successfully!`, 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to generate E-Way Bill PDF', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div
      id="eway-bill-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div
        id="eway-bill-modal"
        className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-200">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                GST E-Way Bill & Dispatch Note
              </h2>
              <p className="text-xs text-slate-500">
                Statutory Electronic Consignment note for goods transit & logistics
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* E-Way Bill Pass Live Banner */}
        <div className="px-6 py-3 bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-indigo-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-600 font-semibold">Generated E-Way Bill No:</span>
            <span className="font-mono font-black text-indigo-900 bg-white px-2 py-0.5 rounded-lg border border-indigo-200">
              {ewayBillNo}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-indigo-700 font-bold">
            <Calendar className="w-3.5 h-3.5" />
            <span>Valid Until: {validity.validUntilDate}</span>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 text-xs sm:text-sm">
          {/* Movement Route Overview */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block">
                Origin / Dispatch From
              </span>
              <p className="font-bold text-slate-900">{ewayBillData.fromName}</p>
              <p className="text-slate-500 text-[11px] font-mono">GSTIN: {ewayBillData.fromGstin}</p>
              <p className="text-slate-600 text-[11px]">{ewayBillData.fromState} [{ewayBillData.fromPincode}]</p>
            </div>

            <div className="space-y-1 sm:border-l sm:border-slate-200 sm:pl-3">
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">
                Destination / Ship To
              </span>
              <p className="font-bold text-slate-900">{ewayBillData.toName}</p>
              <p className="text-slate-500 text-[11px] font-mono">GSTIN: {ewayBillData.toGstin}</p>
              <p className="text-slate-600 text-[11px]">{ewayBillData.toState} [{ewayBillData.toPincode}]</p>
            </div>
          </div>

          {/* Consignment Valuation */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-3 bg-white border border-slate-200 rounded-xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Taxable Base</span>
              <span className="font-bold font-mono text-slate-900">
                {formatCurrency(taxableValue, invoice.currency)}
              </span>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Total GST</span>
              <span className="font-bold font-mono text-purple-700">
                {formatCurrency(totalTax, invoice.currency)}
              </span>
            </div>
            <div className="p-3 bg-indigo-50/80 border border-indigo-100 rounded-xl">
              <span className="text-[10px] text-indigo-700 font-bold uppercase block">Consignment Value</span>
              <span className="font-bold font-mono text-indigo-950">
                {formatCurrency(invoice.grandTotal, invoice.currency)}
              </span>
            </div>
          </div>

          {/* PART B - Transporter & Vehicle Controls */}
          <div className="space-y-3 pt-1">
            <h3 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-indigo-600" />
              PART B: Transport & Vehicle Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Transporter Name</label>
                <input
                  type="text"
                  value={transporterName}
                  onChange={(e) => setTransporterName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Transporter ID / GSTIN</label>
                <input
                  type="text"
                  value={transporterId}
                  onChange={(e) => setTransporterId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Vehicle Registration Number</label>
                <input
                  type="text"
                  value={vehicleNo}
                  onChange={(e) => setVehicleNo(e.target.value.toUpperCase())}
                  placeholder="e.g. GJ-01-AB-1234"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono uppercase font-bold outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Approx. Transit Distance (KM)</label>
                <input
                  type="number"
                  min={1}
                  max={5000}
                  value={approxDistanceKm}
                  onChange={(e) => setApproxDistanceKm(Number(e.target.value) || 10)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Mode of Transport</label>
                <select
                  value={transportMode}
                  onChange={(e) => setTransportMode(e.target.value as any)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 cursor-pointer"
                >
                  <option value="ROAD">Road (Truck / Lorry / Van)</option>
                  <option value="RAIL">Rail (Indian Railways Freight)</option>
                  <option value="AIR">Air Cargo</option>
                  <option value="SHIP">Ship / Coastal Cargo</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Lorry Receipt / Doc No</label>
                <input
                  type="text"
                  value={transDocNo}
                  onChange={(e) => setTransDocNo(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                />
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-[11px] text-emerald-900 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Distance calculated: {approxDistanceKm} km ({validity.days} Day Validity under Section 68 GST Act).
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-200/50 rounded-xl transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isGenerating}
            onClick={handleDownloadPDF}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-indigo-200 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Official E-Way Bill PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};
