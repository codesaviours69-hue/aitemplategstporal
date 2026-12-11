import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, HelpCircle, CheckCircle2, AlertTriangle, X, ArrowRight, Calculator, Globe, Building2 } from 'lucide-react';
import { COUNTRY_TAX_CONFIGS } from '../../utils/taxEngine';

export interface ComplianceWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ComplianceWizardModal: React.FC<ComplianceWizardModalProps> = ({ isOpen, onClose }) => {
  const { setCurrentView, setSelectedCalculator } = useApp();

  const [countryCode, setCountryCode] = useState<string>('IN');
  const [turnoverAmount, setTurnoverAmount] = useState<number>(5000000); // 50 Lakhs default
  const [isB2b, setIsB2b] = useState<boolean>(true);

  if (!isOpen) return null;

  const countryConfig = COUNTRY_TAX_CONFIGS[countryCode] || COUNTRY_TAX_CONFIGS['IN'];

  // Statutory calculation logic
  const getComplianceStatus = () => {
    if (countryCode === 'IN') {
      const thresholdGoods = 4000000; // ₹40 Lakhs
      const thresholdEInvoicing = 50000000; // ₹5 Crore
      const isMandatoryReg = turnoverAmount >= thresholdGoods;
      const isMandatoryEInv = turnoverAmount >= thresholdEInvoicing && isB2b;
      return {
        regRequired: isMandatoryReg,
        regThreshold: '₹40,00,000 (Goods) / ₹20,00,000 (Services)',
        eInvoiceRequired: isMandatoryEInv,
        eInvoiceThreshold: '₹5,00,00,000 (₹5 Crore AATO mandate)',
        rcmApplies: isB2b,
        statutoryBody: 'CBIC / GSTN Portal (India)',
      };
    } else if (countryCode === 'GB') {
      const thresholdVat = 90000; // £90,000
      const isMandatoryReg = turnoverAmount >= thresholdVat;
      return {
        regRequired: isMandatoryReg,
        regThreshold: '£90,000 annual taxable turnover',
        eInvoiceRequired: true,
        eInvoiceThreshold: 'Mandatory Making Tax Digital (MTD) for VAT',
        rcmApplies: isB2b,
        statutoryBody: 'HMRC (United Kingdom)',
      };
    } else if (countryCode === 'AE') {
      const thresholdVat = 375000; // AED 375,000
      const isMandatoryReg = turnoverAmount >= thresholdVat;
      return {
        regRequired: isMandatoryReg,
        regThreshold: 'AED 375,000 mandatory / AED 187,500 voluntary',
        eInvoiceRequired: true,
        eInvoiceThreshold: 'Mandatory FTA E-Invoicing Phase 1',
        rcmApplies: isB2b,
        statutoryBody: 'Federal Tax Authority (UAE)',
      };
    } else if (countryCode === 'US') {
      const isMandatoryReg = turnoverAmount >= 100000;
      return {
        regRequired: isMandatoryReg,
        regThreshold: '$100,000 or 200 transactions (Economic Nexus)',
        eInvoiceRequired: false,
        eInvoiceThreshold: 'Standard State Tax Audit Certificates',
        rcmApplies: false,
        statutoryBody: 'State Revenue Departments (USA)',
      };
    } else {
      const isMandatoryReg = turnoverAmount >= 50000;
      return {
        regRequired: isMandatoryReg,
        regThreshold: `${countryConfig.currency} 50,000 standard statutory limit`,
        eInvoiceRequired: isB2b,
        eInvoiceThreshold: 'Standard B2B Statutory Compliance',
        rcmApplies: isB2b,
        statutoryBody: `${countryConfig.name} National Tax Department`,
      };
    }
  };

  const status = getComplianceStatus();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                1-Minute Statutory Compliance Health Check
                <span className="bg-indigo-100 text-indigo-800 text-[10px] px-2.5 py-0.5 rounded-full font-bold">
                  Free Assessment
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Instantly check your mandatory tax registration thresholds & e-invoicing legal mandates.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold text-slate-800 uppercase tracking-wider mb-1.5">
              Select Tax Jurisdiction *
            </label>
            <select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-indigo-500"
            >
              {Object.keys(COUNTRY_TAX_CONFIGS).map((code) => {
                const c = COUNTRY_TAX_CONFIGS[code];
                return (
                  <option key={code} value={code}>
                    {c.flag} {c.name} ({c.taxSystem})
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-800 uppercase tracking-wider mb-1.5">
              Annual Business Turnover ({countryConfig.currency}) *
            </label>
            <input
              type="number"
              value={turnoverAmount}
              onChange={(e) => setTurnoverAmount(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Dynamic Compliance Results Card */}
        <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-indigo-600" />
              Statutory Evaluation Result
            </span>
            <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-100">
              {status.statutoryBody}
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-start gap-3">
              {status.regRequired ? (
                <div className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  !
                </div>
              ) : (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              )}
              <div>
                <h4 className="font-bold text-slate-900">
                  {status.regRequired ? 'Mandatory Statutory Registration Required' : 'Turnover Within Exemption Limit'}
                </h4>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Threshold Rule: <span className="font-semibold text-slate-800">{status.regThreshold}</span>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              {status.eInvoiceRequired ? (
                <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              )}
              <div>
                <h4 className="font-bold text-slate-900">
                  {status.eInvoiceRequired ? 'Mandatory B2B E-Invoicing Compliance' : 'Optional E-Invoicing'}
                </h4>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  E-Invoice Mandate: <span className="font-semibold text-slate-800">{status.eInvoiceThreshold}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <button
            onClick={() => {
              onClose();
              setSelectedCalculator('gst');
              setCurrentView('tools');
            }}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-colors flex items-center gap-2"
          >
            <Calculator className="w-4 h-4" />
            <span>Launch Tax Calculator for {countryConfig.name}</span>
          </button>
          <button onClick={onClose} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold">
            Close Wizard
          </button>
        </div>
      </div>
    </div>
  );
};
