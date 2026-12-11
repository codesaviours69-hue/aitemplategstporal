import React, { useState } from 'react';
import { useApp, CalculatorType } from '../context/AppContext';
import {
  Calculator,
  Percent,
  RefreshCw,
  ArrowRight,
  ShieldAlert,
  FileText,
  DollarSign,
  Layers,
  HelpCircle,
  CheckCircle2,
  TrendingUp,
  Download,
  Copy,
  Truck,
  Wallet,
  PlaneTakeoff,
  Coins,
  Clock,
  LineChart,
  CreditCard,
  Briefcase,
  Repeat,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  calculateTaxExclusive,
  calculateTaxInclusive,
  calculateReverseTax,
  calculateDiscountAndTax,
  calculateProfitMargin,
  calculateMultiItemTax,
  calculateEWayBillEligibility,
  calculateSalaryTakeHome,
  calculateExportLutTax,
  calculateCryptoTax,
  calculateLatePaymentInterest,
  calculateCagrAndRunway,
  calculateLoanEmiSchedule,
  calculateFreelancerRate,
  calculateSubscriptionPlanner,
  RetainerItem,
  COUNTRY_TAX_CONFIGS,
  roundDecimal,
} from '../utils/taxEngine';
import { formatCurrency, CURRENCY_MAP } from '../utils/currencies';
import { TaxDisclaimerBanner } from '../components/common/TaxDisclaimerBanner';
import { AdSenseSlot } from '../components/ads/AdSenseSlot';

export const ToolsView: React.FC = () => {
  const { selectedCalculator, setSelectedCalculator, currentBusiness, showToast, setCurrentView } = useApp();

  // Tab list
  const tabs: { id: CalculatorType; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'gst', label: 'GST Calculator', icon: Calculator },
    { id: 'vat', label: 'VAT Calculator', icon: Layers },
    { id: 'sales-tax', label: 'US Sales Tax', icon: Percent },
    { id: 'reverse', label: 'Reverse Tax', icon: RefreshCw },
    { id: 'inclusive-exclusive', label: 'Inclusive vs Exclusive', icon: FileText },
    { id: 'discount-tax', label: 'Discount & Tax', icon: DollarSign },
    { id: 'margin-markup', label: 'Margin & Markup', icon: TrendingUp },
    { id: 'currency-tax', label: 'Multi-Currency Tax', icon: RefreshCw },
    { id: 'invoice-calc', label: 'Invoice Tally', icon: Calculator },
    { id: 'eway-bill', label: 'E-Way Bill Limit', icon: Truck },
    { id: 'salary-ctc', label: 'Salary Take-Home', icon: Wallet },
    { id: 'export-lut', label: 'Export Zero-Tax (LUT)', icon: PlaneTakeoff },
    { id: 'crypto-tax', label: 'Crypto & Digital Tax', icon: Coins },
    { id: 'late-payment', label: 'Late Interest & Penalty', icon: Clock },
    { id: 'cagr-valuation', label: 'CAGR & Valuation', icon: LineChart },
    { id: 'loan-emi', label: 'Loan EMI & Amortization', icon: CreditCard },
    { id: 'freelance-rate', label: 'Freelance & Agency Rate', icon: Briefcase },
    { id: 'subscription-planner', label: 'Retainer & MRR Planner', icon: Repeat },
  ];

  // GST State
  const [gstAmount, setGstAmount] = useState<number>(100000);
  const [gstRate, setGstRate] = useState<number>(18);
  const [gstIsInterState, setGstIsInterState] = useState<boolean>(false);
  const [gstIsInclusive, setGstIsInclusive] = useState<boolean>(false);

  // VAT State
  const [vatAmount, setVatAmount] = useState<number>(5000);
  const [vatRate, setVatRate] = useState<number>(20);
  const [vatIsInclusive, setVatIsInclusive] = useState<boolean>(false);

  // Sales Tax State
  const [stAmount, setStAmount] = useState<number>(2500);
  const [stStateRate, setStStateRate] = useState<number>(6.25);
  const [stLocalRate, setStLocalRate] = useState<number>(2.0);

  // Reverse Tax State
  const [revGrossAmount, setRevGrossAmount] = useState<number>(11800);
  const [revRate, setRevRate] = useState<number>(18);

  // Inclusive vs Exclusive State
  const [compAmount, setCompAmount] = useState<number>(10000);
  const [compRate, setCompRate] = useState<number>(18);

  // Discount & Tax State
  const [discListPrice, setDiscListPrice] = useState<number>(10000);
  const [discValue, setDiscValue] = useState<number>(15);
  const [discType, setDiscType] = useState<'PERCENT' | 'FIXED'>('PERCENT');
  const [discTaxRate, setDiscTaxRate] = useState<number>(18);
  const [discIsInclusive, setDiscIsInclusive] = useState<boolean>(false);

  // Margin & Markup State
  const [marginCost, setMarginCost] = useState<number>(8000);
  const [marginSelling, setMarginSelling] = useState<number>(12000);
  const [marginTaxRate, setMarginTaxRate] = useState<number>(18);
  const [marginIsInclusive, setMarginIsInclusive] = useState<boolean>(false);

  // Multi-Currency Tax State
  const [currForeignAmount, setCurrForeignAmount] = useState<number>(5000);
  const [currForeignCode, setCurrForeignCode] = useState<string>('USD');
  const [currBaseCode, setCurrBaseCode] = useState<string>('INR');
  const [currRate, setCurrRate] = useState<number>(86.5);
  const [currTaxRate, setCurrTaxRate] = useState<number>(18);

  // Multi-Item Invoice State
  const [invoiceItems, setInvoiceItems] = useState([
    { id: '1', name: 'Software Development Consulting', quantity: 40, unitPrice: 2500, taxRate: 18, isTaxInclusive: false },
    { id: '2', name: 'Cloud Infrastructure Hosting', quantity: 1, unitPrice: 15000, taxRate: 18, isTaxInclusive: false },
    { id: '3', name: 'Hardware Security Key (FIDO2)', quantity: 5, unitPrice: 3200, taxRate: 12, isTaxInclusive: false },
  ]);

  // E-Way Bill State
  const [ewayValue, setEwayValue] = useState<number>(65000);
  const [ewayDistance, setEwayDistance] = useState<number>(250);
  const [ewayInterState, setEwayInterState] = useState<boolean>(true);

  // Salary Take-Home State
  const [salaryCtc, setSalaryCtc] = useState<number>(1200000);
  const [salaryBasicPct, setSalaryBasicPct] = useState<number>(50);
  const [salaryRegime, setSalaryRegime] = useState<'NEW' | 'OLD'>('NEW');
  const [salaryEpf, setSalaryEpf] = useState<boolean>(true);

  // Export LUT State
  const [exportForeign, setExportForeign] = useState<number>(10000);
  const [exportExRate, setExportExRate] = useState<number>(86.5);

  // Crypto Tax State
  const [cryptoBuy, setCryptoBuy] = useState<number>(50000);
  const [cryptoSell, setCryptoSell] = useState<number>(120000);

  // Late Payment Interest State
  const [lateAmount, setLateAmount] = useState<number>(100000);
  const [lateDays, setLateDays] = useState<number>(45);
  const [lateRate, setLateRate] = useState<number>(18);

  // CAGR & Valuation State
  const [cagrInit, setCagrInit] = useState<number>(1000000);
  const [cagrFinal, setCagrFinal] = useState<number>(3500000);
  const [cagrYears, setCagrYears] = useState<number>(3);
  const [cagrBurn, setCagrBurn] = useState<number>(50000);
  const [cagrCash, setCagrCash] = useState<number>(600000);

  // 1. Loan EMI & Amortization State
  const [emiPrincipal, setEmiPrincipal] = useState<number>(500000);
  const [emiInterest, setEmiInterest] = useState<number>(10.5);
  const [emiTenureMonths, setEmiTenureMonths] = useState<number>(24);
  const [emiPrepayment, setEmiPrepayment] = useState<number>(0);

  // 2. Freelancer & Agency Rate State
  const [flTargetIncome, setFlTargetIncome] = useState<number>(1200000);
  const [flOverheads, setFlOverheads] = useState<number>(200000);
  const [flHoursPerWeek, setFlHoursPerWeek] = useState<number>(30);
  const [flVacationWeeks, setFlVacationWeeks] = useState<number>(4);
  const [flTaxRate, setFlTaxRate] = useState<number>(20);

  // 3. Subscription & Retainer Planner State
  const [retainersList, setRetainersList] = useState<RetainerItem[]>([
    { id: 'ret-1', clientName: 'Acme Software Solutions', planTier: 'Enterprise Growth Retainer', amount: 45000, frequency: 'MONTHLY', startDate: '2026-01-01', status: 'ACTIVE' },
    { id: 'ret-2', clientName: 'Nexus Global Media', planTier: 'Standard Maintenance SLA', amount: 25000, frequency: 'MONTHLY', startDate: '2026-02-01', status: 'ACTIVE' },
    { id: 'ret-3', clientName: 'Apex Digital Agency', planTier: 'Quarterly Advisory Retainer', amount: 90000, frequency: 'QUARTERLY', startDate: '2026-01-15', status: 'ACTIVE' },
  ]);
  const [newClientName, setNewClientName] = useState<string>('');
  const [newPlanTier, setNewPlanTier] = useState<string>('Standard Retainer');
  const [newAmount, setNewAmount] = useState<number>(30000);
  const [newFreq, setNewFreq] = useState<'MONTHLY' | 'QUARTERLY' | 'ANNUAL'>('MONTHLY');

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast('Copied to clipboard!', 'success');
  };

  // Calculations
  const gstResult = gstIsInclusive
    ? calculateTaxInclusive({ grossAmount: gstAmount, taxRate: gstRate, countryCode: 'IN', isInterState: gstIsInterState })
    : calculateTaxExclusive({ netAmount: gstAmount, taxRate: gstRate, countryCode: 'IN', isInterState: gstIsInterState });

  const vatResult = vatIsInclusive
    ? calculateTaxInclusive({ grossAmount: vatAmount, taxRate: vatRate, countryCode: 'GB' })
    : calculateTaxExclusive({ netAmount: vatAmount, taxRate: vatRate, countryCode: 'GB' });

  const combinedSalesTaxRate = roundDecimal(stStateRate + stLocalRate, 4);
  const stResult = calculateTaxExclusive({ netAmount: stAmount, taxRate: combinedSalesTaxRate, countryCode: 'US' });
  const stStateTax = roundDecimal((stAmount * stStateRate) / 100, 2);
  const stLocalTax = roundDecimal((stAmount * stLocalRate) / 100, 2);

  const revResult = calculateReverseTax(revGrossAmount, revRate);

  const compExc = calculateTaxExclusive({ netAmount: compAmount, taxRate: compRate });
  const compInc = calculateTaxInclusive({ grossAmount: compAmount, taxRate: compRate });

  const discResult = calculateDiscountAndTax({
    listPrice: discListPrice,
    discountValue: discValue,
    discountType: discType,
    taxRate: discTaxRate,
    isInclusive: discIsInclusive,
  });

  const marginResult = calculateProfitMargin({
    costPrice: marginCost,
    sellingPrice: marginSelling,
    taxRate: marginTaxRate,
    isTaxInclusive: marginIsInclusive,
  });

  const currConvertedBase = roundDecimal(currForeignAmount * currRate, 2);
  const currTaxResult = calculateTaxExclusive({ netAmount: currConvertedBase, taxRate: currTaxRate });

  const invoiceTally = calculateMultiItemTax(invoiceItems);

  const ewayResult = calculateEWayBillEligibility({ consignmentValue: ewayValue, distanceKm: ewayDistance, isInterState: ewayInterState });
  const salaryResult = calculateSalaryTakeHome({ ctc: salaryCtc, basicPercent: salaryBasicPct, regime: salaryRegime, epfOption: salaryEpf });
  const exportResult = calculateExportLutTax({ foreignAmount: exportForeign, exchangeRate: exportExRate });
  const cryptoResult = calculateCryptoTax({ buyValue: cryptoBuy, sellValue: cryptoSell });
  const lateResult = calculateLatePaymentInterest({ invoiceAmount: lateAmount, overdueDays: lateDays, interestRatePannum: lateRate });
  const cagrResult = calculateCagrAndRunway({ initialVal: cagrInit, finalVal: cagrFinal, years: cagrYears, monthlyBurn: cagrBurn, cashReserve: cagrCash });

  const emiResult = calculateLoanEmiSchedule({
    principal: emiPrincipal,
    annualInterestRate: emiInterest,
    tenureMonths: emiTenureMonths,
    monthlyPrepayment: emiPrepayment,
  });

  const flResult = calculateFreelancerRate({
    targetNetIncome: flTargetIncome,
    annualOverheads: flOverheads,
    billableHoursPerWeek: flHoursPerWeek,
    vacationWeeks: flVacationWeeks,
    taxRatePercent: flTaxRate,
  });

  const subResult = calculateSubscriptionPlanner(retainersList);

  return (
    <div id="tax-tools-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Statutory Tax Tools & Precision Calculators
            </h1>
            <span className="bg-indigo-50 text-indigo-700 font-semibold text-xs px-2.5 py-0.5 rounded-full border border-indigo-100">
              Updated 2026
            </span>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            Standard GST, VAT, US Sales Tax, Reverse Tax, Margin, and Compound Discount Calculators.
          </p>
        </div>
        <button
          onClick={() => setCurrentView('invoice-new')}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-sm font-semibold shadow-md shadow-indigo-200 transition-all self-start md:self-auto"
        >
          <FileText className="w-4 h-4" />
          <span>Create Tax Invoice</span>
        </button>
      </div>

      {/* Calculator Selector Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-100 no-scrollbar">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = selectedCalculator === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setSelectedCalculator(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* AdSense Auto/Managed Slot */}
      <AdSenseSlot format="horizontal" />

      {/* Active Calculator Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Input Panel (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* TAB 1: GST CALCULATOR */}
          {selectedCalculator === 'gst' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Goods & Services Tax (GST) Calculator</h3>
                  <p className="text-xs text-slate-500">Supports Intra-state (CGST + SGST) and Inter-state (IGST) split</p>
                </div>
                <span className="text-2xl">🇮🇳</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    {gstIsInclusive ? 'Tax-Inclusive Gross Total (₹)' : 'Pre-Tax Net Amount (₹)'}
                  </label>
                  <input
                    type="number"
                    value={gstAmount}
                    onChange={(e) => setGstAmount(Math.max(0, Number(e.target.value)))}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-lg font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* GST Rate Preset Chips */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    GST Slab Rate ({gstRate}%)
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {[0, 5, 12, 18, 28].map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setGstRate(rate)}
                        className={`py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                          gstRate === rate
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {rate}%
                      </button>
                    ))}
                  </div>
                </div>

                {/* Calculation Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Tax Type Mode</div>
                      <div className="text-[11px] text-slate-500">{gstIsInclusive ? 'Inclusive (Gross entered)' : 'Exclusive (Net entered)'}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setGstIsInclusive(!gstIsInclusive)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                        gstIsInclusive ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {gstIsInclusive ? 'Inclusive' : 'Exclusive'}
                    </button>
                  </div>

                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Supply Destination</div>
                      <div className="text-[11px] text-slate-500">{gstIsInterState ? 'Inter-State (IGST)' : 'Intra-State (CGST+SGST)'}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setGstIsInterState(!gstIsInterState)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                        gstIsInterState ? 'bg-purple-600 text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {gstIsInterState ? 'IGST' : 'CGST+SGST'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VAT CALCULATOR */}
          {selectedCalculator === 'vat' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Value Added Tax (VAT) Calculator</h3>
                  <p className="text-xs text-slate-500">United Kingdom, European Union & Middle East VAT calculation</p>
                </div>
                <span className="text-2xl">🇬🇧 🇪🇺 🇦🇪</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    {vatIsInclusive ? 'Gross Total Including VAT' : 'Net Pre-Tax Base Amount'}
                  </label>
                  <input
                    type="number"
                    value={vatAmount}
                    onChange={(e) => setVatAmount(Math.max(0, Number(e.target.value)))}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-lg font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Standard & Common VAT Rates
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {[5, 10, 15, 20, 21].map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setVatRate(rate)}
                        className={`py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                          vatRate === rate
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {rate}%
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <div>
                    <div className="text-xs font-semibold text-slate-900">Tax Inclusion Mode</div>
                    <div className="text-[11px] text-slate-500">Toggle whether your entered value already contains VAT</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setVatIsInclusive(!vatIsInclusive)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      vatIsInclusive ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {vatIsInclusive ? 'VAT Inclusive' : 'VAT Exclusive'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: US SALES TAX */}
          {selectedCalculator === 'sales-tax' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">USA State & Local Sales Tax Calculator</h3>
                  <p className="text-xs text-slate-500">Combine State Base Rate + County & Municipal Surtaxes</p>
                </div>
                <span className="text-2xl">🇺🇸</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Pre-Tax Order Amount ($)
                  </label>
                  <input
                    type="number"
                    value={stAmount}
                    onChange={(e) => setStAmount(Math.max(0, Number(e.target.value)))}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-lg font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      State Base Tax Rate (%)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={stStateRate}
                      onChange={(e) => setStStateRate(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      County / Local Surtax (%)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={stLocalRate}
                      onChange={(e) => setStLocalRate(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                </div>

                {/* State Presets */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Popular US State Base Presets
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { name: 'California', rate: 7.25 },
                      { name: 'Texas', rate: 6.25 },
                      { name: 'New York', rate: 4.0 },
                      { name: 'Florida', rate: 6.0 },
                      { name: 'Washington', rate: 6.5 },
                      { name: 'Illinois', rate: 6.25 },
                      { name: 'Pennsylvania', rate: 6.0 },
                      { name: 'Oregon (0%)', rate: 0.0 },
                    ].map((st) => (
                      <button
                        key={st.name}
                        type="button"
                        onClick={() => setStStateRate(st.rate)}
                        className="p-2 rounded-xl text-xs font-medium bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200 text-left transition-colors"
                      >
                        <div className="font-semibold truncate">{st.name}</div>
                        <div className="text-[10px] text-slate-500">{st.rate}%</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: REVERSE TAX CALCULATOR */}
          {selectedCalculator === 'reverse' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Reverse Tax & VAT Extraction Calculator</h3>
                  <p className="text-xs text-slate-500">
                    Extract the exact pre-tax base amount and tax paid from any gross invoice total
                  </p>
                </div>
                <RefreshCw className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Gross Final Amount (Tax-Inclusive Total)
                  </label>
                  <input
                    type="number"
                    value={revGrossAmount}
                    onChange={(e) => setRevGrossAmount(Math.max(0, Number(e.target.value)))}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-lg font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Statutory Tax Rate (%)
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      value={revRate}
                      onChange={(e) => setRevRate(Math.max(0, Number(e.target.value)))}
                      className="w-32 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-base font-semibold text-slate-900"
                    />
                    <div className="flex gap-2">
                      {[5, 12, 18, 20, 28].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRevRate(r)}
                          className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-indigo-50 rounded-lg border border-slate-200"
                        >
                          {r}%
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-indigo-50/70 border border-indigo-100 rounded-xl space-y-2 text-xs text-indigo-950">
                  <div className="font-semibold text-indigo-900">Mathematical Extraction Formula:</div>
                  <div className="font-mono bg-white p-2.5 rounded-lg border border-indigo-200/80 text-indigo-800">
                    Base Amount = Gross Total ÷ (1 + (Tax Rate ÷ 100))
                    <br />
                    Tax Component = Gross Total - Base Amount
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: INCLUSIVE VS EXCLUSIVE COMPARISON */}
          {selectedCalculator === 'inclusive-exclusive' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Tax Inclusive vs Exclusive Comparison</h3>
                  <p className="text-xs text-slate-500">Understand the difference in merchant revenue and customer pricing</p>
                </div>
                <FileText className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Benchmark Amount
                    </label>
                    <input
                      type="number"
                      value={compAmount}
                      onChange={(e) => setCompAmount(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-base font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Tax Rate (%)
                    </label>
                    <input
                      type="number"
                      value={compRate}
                      onChange={(e) => setCompRate(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-base font-semibold text-slate-900"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: DISCOUNT & TAX */}
          {selectedCalculator === 'discount-tax' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Discount & Statutory Tax Calculator</h3>
                  <p className="text-xs text-slate-500">Calculate final payable amounts when applying volume discounts</p>
                </div>
                <DollarSign className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Original Catalog List Price
                  </label>
                  <input
                    type="number"
                    value={discListPrice}
                    onChange={(e) => setDiscListPrice(Math.max(0, Number(e.target.value)))}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-lg font-semibold text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Discount Value
                    </label>
                    <input
                      type="number"
                      value={discValue}
                      onChange={(e) => setDiscValue(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Discount Unit
                    </label>
                    <select
                      value={discType}
                      onChange={(e) => setDiscType(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    >
                      <option value="PERCENT">Percentage (%)</option>
                      <option value="FIXED">Fixed Amount Currency</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Applicable Tax Rate (%)
                  </label>
                  <input
                    type="number"
                    value={discTaxRate}
                    onChange={(e) => setDiscTaxRate(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: MARGIN & MARKUP */}
          {selectedCalculator === 'margin-markup' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Profit Margin & Markup Tax Calculator</h3>
                  <p className="text-xs text-slate-500">Calculate net profit after fulfilling statutory tax liability</p>
                </div>
                <TrendingUp className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Unit Cost Price (COGS)
                    </label>
                    <input
                      type="number"
                      value={marginCost}
                      onChange={(e) => setMarginCost(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Unit Selling Price
                    </label>
                    <input
                      type="number"
                      value={marginSelling}
                      onChange={(e) => setMarginSelling(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Tax Rate (%)
                    </label>
                    <input
                      type="number"
                      value={marginTaxRate}
                      onChange={(e) => setMarginTaxRate(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Selling Price Type
                    </label>
                    <select
                      value={marginIsInclusive ? 'inc' : 'exc'}
                      onChange={(e) => setMarginIsInclusive(e.target.value === 'inc')}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    >
                      <option value="exc">Tax Exclusive (Plus Tax)</option>
                      <option value="inc">Tax Inclusive (Inside Price)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: MULTI-CURRENCY TAX */}
          {selectedCalculator === 'currency-tax' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Multi-Currency International Tax Converter</h3>
                  <p className="text-xs text-slate-500">Calculate local tax liabilities on foreign currency invoices</p>
                </div>
                <RefreshCw className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Foreign Invoice Amount
                    </label>
                    <input
                      type="number"
                      value={currForeignAmount}
                      onChange={(e) => setCurrForeignAmount(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-base font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Foreign Currency
                    </label>
                    <select
                      value={currForeignCode}
                      onChange={(e) => setCurrForeignCode(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="AED">AED (AED)</option>
                      <option value="CAD">CAD (CA$)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Exchange Rate (1 {currForeignCode} = )
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={currRate}
                      onChange={(e) => setCurrRate(Math.max(0.01, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Domestic Tax Rate (%)
                    </label>
                    <input
                      type="number"
                      value={currTaxRate}
                      onChange={(e) => setCurrTaxRate(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 10: E-WAY BILL LIMIT */}
          {selectedCalculator === 'eway-bill' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">E-Way Bill Mandatory Limit & Validity Calculator</h3>
                  <p className="text-xs text-slate-500">Statutory threshold (₹50,000) and validity days under GST Rule 138</p>
                </div>
                <Truck className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Consignment Goods Invoice Value (₹)
                  </label>
                  <input
                    type="number"
                    value={ewayValue}
                    onChange={(e) => setEwayValue(Math.max(0, Number(e.target.value)))}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-lg font-semibold text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Transit Distance (Km)
                    </label>
                    <input
                      type="number"
                      value={ewayDistance}
                      onChange={(e) => setEwayDistance(Math.max(1, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Supply Type
                    </label>
                    <button
                      type="button"
                      onClick={() => setEwayInterState(!ewayInterState)}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all border ${
                        ewayInterState ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {ewayInterState ? 'Inter-State Consignment' : 'Intra-State Movement'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 11: SALARY TAKE-HOME */}
          {selectedCalculator === 'salary-ctc' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Salary CTC to In-Hand Take-Home Calculator</h3>
                  <p className="text-xs text-slate-500">Calculate net monthly salary after EPF, Professional Tax, and Income Tax</p>
                </div>
                <Wallet className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Annual Cost to Company (CTC ₹)
                  </label>
                  <input
                    type="number"
                    value={salaryCtc}
                    onChange={(e) => setSalaryCtc(Math.max(0, Number(e.target.value)))}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-lg font-semibold text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Basic (% of CTC)
                    </label>
                    <input
                      type="number"
                      value={salaryBasicPct}
                      onChange={(e) => setSalaryBasicPct(Math.min(100, Math.max(10, Number(e.target.value))))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Tax Regime
                    </label>
                    <select
                      value={salaryRegime}
                      onChange={(e) => setSalaryRegime(e.target.value as 'NEW' | 'OLD')}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    >
                      <option value="NEW">New Tax Regime (2026 Default)</option>
                      <option value="OLD">Old Tax Regime</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Deduct EPF (12%)
                    </label>
                    <button
                      type="button"
                      onClick={() => setSalaryEpf(!salaryEpf)}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all border ${
                        salaryEpf ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {salaryEpf ? 'EPF Included' : 'Opt Out EPF'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 12: EXPORT ZERO-TAX (LUT) */}
          {selectedCalculator === 'export-lut' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Export Zero-Tax (LUT Bond Exemption) Calculator</h3>
                  <p className="text-xs text-slate-500">Compute zero-rated GST savings under Letter of Undertaking (Rule 96A)</p>
                </div>
                <PlaneTakeoff className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Foreign Export Invoice ($ USD)
                    </label>
                    <input
                      type="number"
                      value={exportForeign}
                      onChange={(e) => setExportForeign(Math.max(0, Number(e.target.value)))}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-lg font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Exchange Rate (1 USD = ₹)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={exportExRate}
                      onChange={(e) => setExportExRate(Math.max(1, Number(e.target.value)))}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-lg font-semibold text-slate-900"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 13: CRYPTO TAX */}
          {selectedCalculator === 'crypto-tax' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Crypto & Virtual Digital Assets (VDA) Tax Calculator</h3>
                  <p className="text-xs text-slate-500">Statutory 30% flat income tax + 4% cess + 1% TDS deduction</p>
                </div>
                <Coins className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Total Buy / Purchase Cost (₹)
                    </label>
                    <input
                      type="number"
                      value={cryptoBuy}
                      onChange={(e) => setCryptoBuy(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-base font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Total Sale / Transfer Value (₹)
                    </label>
                    <input
                      type="number"
                      value={cryptoSell}
                      onChange={(e) => setCryptoSell(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-base font-semibold text-slate-900"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 14: LATE PAYMENT INTEREST */}
          {selectedCalculator === 'late-payment' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Overdue Invoice Interest & MSME Penalty Calculator</h3>
                  <p className="text-xs text-slate-500">Statutory Interest under MSMED Act / GST Section 50</p>
                </div>
                <Clock className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Overdue Principal Invoice Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={lateAmount}
                    onChange={(e) => setLateAmount(Math.max(0, Number(e.target.value)))}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-lg font-semibold text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Days Past Due
                    </label>
                    <input
                      type="number"
                      value={lateDays}
                      onChange={(e) => setLateDays(Math.max(1, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Annual Interest Rate (%)
                    </label>
                    <input
                      type="number"
                      value={lateRate}
                      onChange={(e) => setLateRate(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 15: CAGR & VALUATION */}
          {selectedCalculator === 'cagr-valuation' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Compound Annual Growth (CAGR) & Cash Runway Calculator</h3>
                  <p className="text-xs text-slate-500">Calculate annual compounded returns and operational runway duration</p>
                </div>
                <LineChart className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Initial Value (₹)
                    </label>
                    <input
                      type="number"
                      value={cagrInit}
                      onChange={(e) => setCagrInit(Math.max(1, Number(e.target.value)))}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Ending Value (₹)
                    </label>
                    <input
                      type="number"
                      value={cagrFinal}
                      onChange={(e) => setCagrFinal(Math.max(1, Number(e.target.value)))}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Duration (Years)
                    </label>
                    <input
                      type="number"
                      value={cagrYears}
                      onChange={(e) => setCagrYears(Math.max(1, Number(e.target.value)))}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Monthly Cash Burn Rate (₹)
                    </label>
                    <input
                      type="number"
                      value={cagrBurn}
                      onChange={(e) => setCagrBurn(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Total Liquid Reserve (₹)
                    </label>
                    <input
                      type="number"
                      value={cagrCash}
                      onChange={(e) => setCagrCash(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 16: LOAN EMI & AMORTIZATION PLANNER */}
          {selectedCalculator === 'loan-emi' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Business Loan EMI & Amortization Schedule</h3>
                  <p className="text-xs text-slate-500">Calculate monthly loan repayments, interest breakdown, and prepayments</p>
                </div>
                <CreditCard className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Loan Principal Amount (₹)
                    </label>
                    <input
                      type="number"
                      value={emiPrincipal}
                      onChange={(e) => setEmiPrincipal(Math.max(1000, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Annual Interest Rate (%)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={emiInterest}
                      onChange={(e) => setEmiInterest(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Tenure (Months)
                    </label>
                    <input
                      type="number"
                      value={emiTenureMonths}
                      onChange={(e) => setEmiTenureMonths(Math.max(1, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Optional Extra Prepayment (₹/Mo)
                    </label>
                    <input
                      type="number"
                      value={emiPrepayment}
                      onChange={(e) => setEmiPrepayment(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 17: FREELANCER & AGENCY RATE CALCULATOR */}
          {selectedCalculator === 'freelance-rate' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Freelancer & Agency Rate Calculator</h3>
                  <p className="text-xs text-slate-500">Determine minimum billable hourly rate based on income targets & overheads</p>
                </div>
                <Briefcase className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Target Net Annual Take-Home (₹)
                    </label>
                    <input
                      type="number"
                      value={flTargetIncome}
                      onChange={(e) => setFlTargetIncome(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Annual Overheads & Software (₹)
                    </label>
                    <input
                      type="number"
                      value={flOverheads}
                      onChange={(e) => setFlOverheads(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Billable Hours / Wk
                    </label>
                    <input
                      type="number"
                      value={flHoursPerWeek}
                      onChange={(e) => setFlHoursPerWeek(Math.max(1, Number(e.target.value)))}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Vacation Wks / Yr
                    </label>
                    <input
                      type="number"
                      value={flVacationWeeks}
                      onChange={(e) => setFlVacationWeeks(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Est. Tax Rate (%)
                    </label>
                    <input
                      type="number"
                      value={flTaxRate}
                      onChange={(e) => setFlTaxRate(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 18: SUBSCRIPTION & RETAINER PLANNER */}
          {selectedCalculator === 'subscription-planner' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Client Subscription & Retainer Planner</h3>
                  <p className="text-xs text-slate-500">Track monthly recurring revenue (MRR), ARR, and client retainer contracts</p>
                </div>
                <Repeat className="w-6 h-6 text-indigo-600" />
              </div>

              {/* Add New Retainer Form */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <div className="font-bold text-xs text-slate-800">Add Client Retainer Contract:</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Client Name (e.g. Acme Corp)"
                    value={newClientName}
                    onChange={(e) => setNewClientName(e.target.value)}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                  />
                  <input
                    type="text"
                    placeholder="Retainer Plan Tier Name"
                    value={newPlanTier}
                    onChange={(e) => setNewPlanTier(e.target.value)}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="number"
                    placeholder="Amount (₹)"
                    value={newAmount}
                    onChange={(e) => setNewAmount(Math.max(0, Number(e.target.value)))}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl font-semibold"
                  />
                  <select
                    value={newFreq}
                    onChange={(e) => setNewFreq(e.target.value as any)}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl font-semibold"
                  >
                    <option value="MONTHLY">Monthly</option>
                    <option value="QUARTERLY">Quarterly</option>
                    <option value="ANNUAL">Annual</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => {
                      if (!newClientName.trim()) {
                        showToast('Please enter a client name', 'warning');
                        return;
                      }
                      const newItem: RetainerItem = {
                        id: `ret-${Date.now()}`,
                        clientName: newClientName,
                        planTier: newPlanTier || 'Standard Retainer',
                        amount: newAmount,
                        frequency: newFreq,
                        startDate: new Date().toISOString().split('T')[0],
                        status: 'ACTIVE',
                      };
                      setRetainersList([newItem, ...retainersList]);
                      setNewClientName('');
                      showToast(`Retainer for ${newItem.clientName} added!`, 'success');
                    }}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Retainer</span>
                  </button>
                </div>
              </div>

              {/* Retainers List */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Active Retainer Contracts ({retainersList.length})</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {retainersList.map((ret) => (
                    <div key={ret.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-slate-900">{ret.clientName}</div>
                        <div className="text-[11px] text-slate-500">{ret.planTier} • <span className="font-mono font-semibold text-indigo-700">{ret.frequency}</span></div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-slate-900">₹{ret.amount.toLocaleString()}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setRetainersList(retainersList.filter((r) => r.id !== ret.id));
                            showToast('Retainer removed', 'info');
                          }}
                          className="p-1 text-slate-400 hover:text-rose-600 rounded cursor-pointer"
                          title="Remove Retainer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Statutory Disclaimer */}
          <TaxDisclaimerBanner compact />
        </div>

        {/* Right Output Results Panel (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl border border-slate-800 space-y-6 sticky top-24">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                  Precision Calculation Result
                </span>
                <h4 className="text-lg font-bold text-white">Financial Summary</h4>
              </div>
              <button
                onClick={() => copyToClipboard(JSON.stringify(gstResult, null, 2))}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                title="Copy Results JSON"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>

            {/* Dynamic Results Display according to active tab */}
            {selectedCalculator === 'gst' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Taxable Base Value (Net):</span>
                    <span className="font-semibold text-white">₹{gstResult.netAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  
                  {gstIsInterState ? (
                    <div className="flex justify-between text-xs text-purple-300">
                      <span>IGST ({gstRate}%):</span>
                      <span className="font-semibold">₹{gstResult.taxAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                  ) : (
                    <>
                      <div className="flex justify-between text-xs text-indigo-300">
                        <span>CGST ({gstRate / 2}%):</span>
                        <span className="font-semibold">₹{(gstResult.taxAmount / 2).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                      </div>
                      <div className="flex justify-between text-xs text-indigo-300">
                        <span>SGST/UTGST ({gstRate / 2}%):</span>
                        <span className="font-semibold">₹{(gstResult.taxAmount / 2).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                      </div>
                    </>
                  )}

                  <div className="pt-2 border-t border-slate-700 flex justify-between text-sm font-bold text-emerald-400">
                    <span>Total Gross Payable:</span>
                    <span>₹{gstResult.grossAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>

                <div className="text-xs text-slate-400 space-y-1 bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                  <div className="text-slate-300 font-semibold">Statutory Accounting Note:</div>
                  <div>• Intra-State supplies split tax evenly into Central (CGST) and State (SGST).</div>
                  <div>• Inter-State supplies levy Integrated GST (IGST).</div>
                </div>
              </div>
            )}

            {selectedCalculator === 'vat' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Net Supply Base:</span>
                    <span className="font-semibold text-white">£{vatResult.netAmount.toLocaleString('en-GB', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-xs text-indigo-300">
                    <span>VAT Component ({vatRate}%):</span>
                    <span className="font-semibold">£{vatResult.taxAmount.toLocaleString('en-GB', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-sm font-bold text-emerald-400">
                    <span>Gross Invoice Total:</span>
                    <span>£{vatResult.grossAmount.toLocaleString('en-GB', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'sales-tax' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Pre-Tax Base Order:</span>
                    <span className="font-semibold text-white">${stResult.netAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-xs text-indigo-300">
                    <span>State Base Tax ({stStateRate}%):</span>
                    <span className="font-semibold">${stStateTax.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-xs text-purple-300">
                    <span>County & Local Tax ({stLocalRate}%):</span>
                    <span className="font-semibold">${stLocalTax.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-xs text-amber-300 font-semibold">
                    <span>Combined Effective Tax ({combinedSalesTaxRate}%):</span>
                    <span>${stResult.taxAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-sm font-bold text-emerald-400">
                    <span>Total Customer Payable:</span>
                    <span>${stResult.grossAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'reverse' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Extracted Base Amount:</span>
                    <span className="font-semibold text-white">{revResult.baseAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-xs text-indigo-300">
                    <span>Extracted Tax Component ({revRate}%):</span>
                    <span className="font-semibold">{revResult.taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-sm font-bold text-emerald-400">
                    <span>Entered Gross Total:</span>
                    <span>{revResult.grossAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'inclusive-exclusive' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-3 bg-slate-800 rounded-xl space-y-1">
                    <div className="text-slate-400 font-semibold">Exclusive Model</div>
                    <div>Net: {compExc.netAmount}</div>
                    <div className="text-indigo-300">Tax: {compExc.taxAmount}</div>
                    <div className="font-bold text-emerald-400">Gross: {compExc.grossAmount}</div>
                  </div>
                  <div className="p-3 bg-slate-800 rounded-xl space-y-1">
                    <div className="text-slate-400 font-semibold">Inclusive Model</div>
                    <div>Net: {compInc.netAmount}</div>
                    <div className="text-indigo-300">Tax: {compInc.taxAmount}</div>
                    <div className="font-bold text-emerald-400">Gross: {compInc.grossAmount}</div>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'discount-tax' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Catalog List Price:</span>
                    <span>{discResult.listPrice}</span>
                  </div>
                  <div className="flex justify-between text-xs text-rose-300">
                    <span>Discount Deducted:</span>
                    <span>-{discResult.discountAmount}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Taxable Discounted Base:</span>
                    <span className="font-semibold">{discResult.netAmount}</span>
                  </div>
                  <div className="flex justify-between text-xs text-indigo-300">
                    <span>Tax Amount ({discTaxRate}%):</span>
                    <span>+{discResult.taxAmount}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-sm font-bold text-emerald-400">
                    <span>Final Amount Payable:</span>
                    <span>{discResult.grossAmount}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'margin-markup' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Gross Profit:</span>
                    <span className="font-semibold text-white">{marginResult.profit}</span>
                  </div>
                  <div className="flex justify-between text-xs text-indigo-300">
                    <span>Profit Margin:</span>
                    <span className="font-bold">{marginResult.marginPercentage}%</span>
                  </div>
                  <div className="flex justify-between text-xs text-purple-300">
                    <span>Markup Percentage:</span>
                    <span className="font-bold">{marginResult.markupPercentage}%</span>
                  </div>
                  <div className="flex justify-between text-xs text-amber-300">
                    <span>Tax Liability:</span>
                    <span>{marginResult.taxAmount}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-sm font-bold text-emerald-400">
                    <span>Net Take-Home Profit:</span>
                    <span>{marginResult.netProfit}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'currency-tax' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Foreign Amount:</span>
                    <span className="font-semibold text-white">{currForeignCode} {currForeignAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Converted Domestic Base ({currBaseCode}):</span>
                    <span className="font-semibold">₹{currConvertedBase.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-indigo-300">
                    <span>Estimated Domestic Tax ({currTaxRate}%):</span>
                    <span className="font-semibold">₹{currTaxResult.taxAmount.toLocaleString()}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-sm font-bold text-emerald-400">
                    <span>Total Tax-Inclusive Remittance:</span>
                    <span>₹{currTaxResult.grossAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'invoice-calc' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Combined Subtotal (Net):</span>
                    <span className="font-semibold text-white">₹{invoiceTally.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-indigo-300">
                    <span>Total Aggregated Tax:</span>
                    <span className="font-semibold">₹{invoiceTally.totalTax.toLocaleString()}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-sm font-bold text-emerald-400">
                    <span>Grand Total:</span>
                    <span>₹{invoiceTally.grossTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'eway-bill' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>E-Way Bill Obligation:</span>
                    <span className={`font-bold px-2 py-0.5 rounded ${ewayResult.isRequired ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                      {ewayResult.isRequired ? 'MANDATORY (Rule 138)' : 'EXEMPT (< ₹50k)'}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Validity Window:</span>
                    <span className="font-semibold text-white">{ewayResult.validityDays} Day(s) (100km/day)</span>
                  </div>
                  <div className="flex justify-between text-xs text-indigo-300">
                    <span>Estimated 18% GST Component:</span>
                    <span>₹{ewayResult.estimatedTax.toLocaleString()}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-xs text-rose-300">
                    <span>Non-Compliance Penalty Risk:</span>
                    <span className="font-bold">₹{ewayResult.minPenalty.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'salary-ctc' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Annual CTC:</span>
                    <span className="font-semibold text-white">₹{salaryResult.ctc.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-rose-300">
                    <span>Monthly Income Tax (TDS):</span>
                    <span>-₹{salaryResult.monthlyTax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Employee EPF (Monthly):</span>
                    <span>-₹{(salaryResult.annualEpfEmployee / 12).toLocaleString()}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-sm font-bold text-emerald-400">
                    <span>Monthly Net In-Hand Salary:</span>
                    <span>₹{salaryResult.netTakeHomeMonthly.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-emerald-300">
                    <span>Annual Net Take-Home:</span>
                    <span className="font-semibold">₹{salaryResult.netTakeHomeAnnual.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'export-lut' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Export Invoice Value:</span>
                    <span className="font-semibold text-white">${exportResult.foreignAmount.toLocaleString()} USD</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Converted INR Base:</span>
                    <span className="font-semibold">₹{exportResult.convertedInrBase.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-emerald-300">
                    <span>Saved 18% GST (LUT Exemption):</span>
                    <span className="font-bold">₹{exportResult.savedGstExemption.toLocaleString()}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-xs text-amber-300">
                    <span>Est. Advance Income Tax (15%):</span>
                    <span className="font-semibold">₹{exportResult.estimatedAdvanceTax.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'crypto-tax' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Taxable Capital Gain:</span>
                    <span className="font-semibold text-white">₹{cryptoResult.gain.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-indigo-300">
                    <span>Flat 30% Income Tax:</span>
                    <span>₹{cryptoResult.flatTax30Percent.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-indigo-300">
                    <span>4% Health & Ed Cess:</span>
                    <span>₹{cryptoResult.cess4Percent.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-amber-300">
                    <span>1% Mandatory TDS Deduction:</span>
                    <span>₹{cryptoResult.tds1Percent.toLocaleString()}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-xs text-rose-300 font-bold">
                    <span>Total Tax Payable:</span>
                    <span>₹{cryptoResult.totalTaxPayable.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-emerald-400">
                    <span>Net Profit Post-Tax:</span>
                    <span>₹{cryptoResult.netProfitPostTax.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'late-payment' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Overdue Principal:</span>
                    <span className="font-semibold text-white">₹{lateResult.invoiceAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-amber-300">
                    <span>Accrued Interest ({lateResult.overdueDays} days @ {lateResult.interestRatePannum}%):</span>
                    <span className="font-semibold">₹{lateResult.interestAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-purple-300">
                    <span>MSME Recovery Penalty Charge:</span>
                    <span className="font-semibold">₹{lateResult.statutoryRecoveryCharge.toLocaleString()}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-sm font-bold text-emerald-400">
                    <span>Total Claimable Payable Amount:</span>
                    <span>₹{lateResult.totalClaimableAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'cagr-valuation' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs text-indigo-300 font-bold">
                    <span>Compound Annual Growth Rate (CAGR):</span>
                    <span className="text-base">{cagrResult.cagrPercent}%</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Total Growth Multiplier:</span>
                    <span className="font-semibold">{cagrResult.totalGrowthMultiplier}x</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-sm font-bold text-emerald-400">
                    <span>Operational Cash Runway:</span>
                    <span>{cagrResult.runwayMonths === 999 ? 'Infinite' : `${cagrResult.runwayMonths} Months`}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'loan-emi' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2.5">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Loan Principal:</span>
                    <span className="font-semibold text-white">₹{emiResult.principal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-emerald-400">
                    <span>Monthly EMI:</span>
                    <span>₹{emiResult.emi.toLocaleString()} / mo</span>
                  </div>
                  <div className="flex justify-between text-xs text-indigo-300">
                    <span>Total Interest Payable:</span>
                    <span className="font-semibold">₹{emiResult.totalInterest.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Est. Processing Fee (1%):</span>
                    <span>₹{emiResult.processingFeeAmount.toLocaleString()}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-xs font-bold text-purple-300">
                    <span>Total Cost of Borrowing:</span>
                    <span>₹{emiResult.totalPayment.toLocaleString()}</span>
                  </div>
                </div>

                {/* Amortization Table Preview */}
                <div className="space-y-1">
                  <div className="text-[11px] font-bold text-slate-300 uppercase">First 6 Months Repayment Schedule:</div>
                  <div className="max-h-40 overflow-y-auto text-[10px] space-y-1">
                    {emiResult.schedule.slice(0, 6).map((row) => (
                      <div key={row.month} className="p-2 bg-slate-950/80 rounded border border-slate-800 flex justify-between">
                        <span>Mo #{row.month}</span>
                        <span>Princ: ₹{row.principalPaid.toLocaleString()}</span>
                        <span className="text-amber-300">Int: ₹{row.interestPaid.toLocaleString()}</span>
                        <span className="font-semibold text-emerald-400">Bal: ₹{row.closingBalance.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'freelance-rate' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2.5">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Target Take-Home Income:</span>
                    <span className="font-semibold text-white">₹{flResult.targetNetIncome.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Required Gross Revenue:</span>
                    <span>₹{flResult.totalRevenueNeeded.toLocaleString()} / yr</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Total Billable Hours / Year:</span>
                    <span>{flResult.totalBillableHoursYear} hrs ({flResult.workingWeeks} wks)</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-base font-extrabold text-emerald-400">
                    <span>Minimum Hourly Rate:</span>
                    <span>₹{flResult.minHourlyRate.toLocaleString()} / hr</span>
                  </div>
                  <div className="flex justify-between text-xs text-indigo-300 font-semibold">
                    <span>Recommended Day Rate (8h):</span>
                    <span>₹{flResult.dayRate.toLocaleString()} / day</span>
                  </div>
                  <div className="flex justify-between text-xs text-purple-300 font-semibold">
                    <span>Recommended Monthly Retainer:</span>
                    <span>₹{flResult.monthlyRetainer.toLocaleString()} / mo</span>
                  </div>
                </div>
              </div>
            )}

            {selectedCalculator === 'subscription-planner' && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-800/80 rounded-xl space-y-2.5">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Total Retainer Clients:</span>
                    <span className="font-semibold text-white">{subResult.totalRetainersCount} Clients ({subResult.activeCount} Active)</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700 flex justify-between text-base font-extrabold text-emerald-400">
                    <span>Monthly Recurring Revenue (MRR):</span>
                    <span>₹{subResult.mrr.toLocaleString()} / mo</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-indigo-300">
                    <span>Annual Recurring Revenue (ARR):</span>
                    <span>₹{subResult.arr.toLocaleString()} / yr</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2">
                  <div className="font-bold text-indigo-400">⚡ Instant Retainer Invoicing:</div>
                  <p className="text-[11px] text-slate-400">Generate recurring invoices for all active client retainers with 1 click in the Invoicing workspace.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentView('invoice-new');
                      showToast('Switched to Invoice Generator with Retainer template!', 'success');
                    }}
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors"
                  >
                    Convert Retainers to Invoice
                  </button>
                </div>
              </div>
            )}

            {/* Download Tax Audit Certificate Action */}
            <div className="pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => {
                  const summaryMap: Record<string, { net: number; tax: number; gross: number }> = {
                    gst: { net: gstResult.netAmount, tax: gstResult.taxAmount, gross: gstResult.grossAmount },
                    vat: { net: vatResult.netAmount, tax: vatResult.taxAmount, gross: vatResult.grossAmount },
                    'sales-tax': { net: stResult.netAmount, tax: stResult.taxAmount, gross: stResult.grossAmount },
                    reverse: { net: revResult.netAmount, tax: revResult.taxAmount, gross: revResult.grossAmount },
                    'discount-tax': { net: discResult.netBeforeTax, tax: discResult.taxAmount, gross: discResult.finalPayable },
                  };
                  const activeSummary = summaryMap[selectedCalculator] || summaryMap.gst;
                  const auditContent = `====================================================\nAITEMPLATE.IN — TAX CALCULATION SUMMARY\n====================================================\nTimestamp: ${new Date().toLocaleString()}\nCalculator: ${selectedCalculator.toUpperCase()}\n\nSUMMARY:\n- Net Base Amount: ${activeSummary.net.toLocaleString()}\n- Calculated Tax: ${activeSummary.tax.toLocaleString()}\n- Total Gross Amount: ${activeSummary.gross.toLocaleString()}\n\nDISCLAIMER:\nComputed using decimal-safe standard indirect tax formulas for internal estimation and reference only.\n====================================================\n`;
                  const blob = new Blob([auditContent], { type: 'text/plain;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `tax-calculation-summary-${selectedCalculator}-${Date.now()}.txt`;
                  a.click();
                  URL.revokeObjectURL(url);
                  showToast('Tax calculation summary downloaded', 'success');
                }}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Calculation Summary (.txt)</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Educational Methodology & Formula Reference Section */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
            Formula Reference &amp; Calculation Guide
          </span>
          <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            How Our Indirect Tax &amp; Business Finance Calculators Work
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Every calculator above follows standard statutory indirect tax mathematics with strict two-decimal rounding so you can cross-verify supplier bills, quote B2B clients accurately, and prepare monthly or quarterly tax summaries without rounding drift.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">1. Exclusive vs. Inclusive Tax Math</h3>
            <p>
              When adding tax to a pre-tax quote (<strong>Tax-Exclusive</strong>), multiply the net base by <code>Rate / 100</code> and add it to the base. When extracting tax from an MRP or retail price (<strong>Tax-Inclusive / Reverse Tax</strong>), always divide the gross total by <code>(1 + Rate / 100)</code>—never multiply the gross figure directly by the tax percentage.
            </p>
          </div>

          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">2. Dual Indian GST Split (CGST + SGST vs. IGST)</h3>
            <p>
              For domestic supplies within the same Indian state, the GST slab (5%, 12%, 18%, or 28%) divides evenly into 50% <strong>CGST</strong> and 50% <strong>SGST</strong>. For inter-state supplies across different states, the full percentage applies as <strong>IGST</strong>. Service exports under a valid Letter of Undertaking (LUT) qualify for 0% Zero-Rated tax.
            </p>
          </div>

          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">3. UK/EU VAT &amp; US State + Local Sales Tax</h3>
            <p>
              UK VAT (20% standard, 5% reduced) and EU VAT use single-line destination VAT rates on B2C sales and Reverse Charge (0%) on cross-border B2B sales. US Sales Tax combines a state base rate with county, city, and special district rates, calculated on the taxable subtotal after qualifying trade discounts.
            </p>
          </div>

          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">4. Margin vs. Markup Pricing Accuracy</h3>
            <p>
              <strong>Markup</strong> measures profit as a percentage of your purchase cost (<code>Profit / Cost</code>), whereas <strong>Gross Margin</strong> measures profit as a percentage of your selling price (<code>Profit / Net Revenue</code>). Always strip out GST or VAT before computing true operating margins.
            </p>
          </div>

          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">5. E-Way Bill Threshold &amp; Transit Validity</h3>
            <p>
              In India, moving taxable goods by motorized transport requires an E-Way Bill when the gross consignment value (including GST) exceeds ₹50,000 for inter-state shipments. Standard cargo validity grants 1 day for every 200 km or part thereof.
            </p>
          </div>

          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">6. Freelancer Rates, Late Interest &amp; Loan EMI</h3>
            <p>
              Beyond indirect taxes, use our business finance tabs to calculate billable freelancer hourly rates after taxes and overhead, compute daily overdue invoice interest, project SaaS MRR/ARR retainers, and check monthly EMI amortization schedules.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <p className="text-xs text-slate-600">
            Want step-by-step statutory walkthroughs and worked examples?
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                setCurrentView('blog');
              }}
              className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded-xl text-xs transition-colors"
            >
              Read Tax Guides &amp; Articles →
            </a>
            <a
              href="/countries"
              onClick={(e) => {
                e.preventDefault();
                setCurrentView('countries');
              }}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs transition-colors"
            >
              Browse 14 Country Hubs →
            </a>
          </div>
        </div>
      </section>

      <TaxDisclaimerBanner />
    </div>
  );
};
