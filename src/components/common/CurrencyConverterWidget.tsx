import React, { useState, useEffect, useCallback } from 'react';
import {
  RefreshCw,
  TrendingUp,
  ArrowRightLeft,
  DollarSign,
  Info,
  Check,
  Edit3,
  Globe,
  Sliders,
  ChevronDown,
  ChevronUp,
  Coins,
} from 'lucide-react';
import { formatCurrency, fetchLiveExchangeRates, SUPPORTED_CURRENCIES, CURRENCIES } from '../../utils/currencies';

interface CurrencyConverterWidgetProps {
  invoiceCurrency: string;
  baseCurrency: string;
  subtotal: number;
  totalTax: number;
  grandTotal: number;
  taxType?: string;
  onExchangeRateChange?: (rate: number, isCustom: boolean) => void;
  onApplyPriceToLineItem?: (calculatedUnitPrice: number) => void;
  className?: string;
}

export const CurrencyConverterWidget: React.FC<CurrencyConverterWidgetProps> = ({
  invoiceCurrency,
  baseCurrency,
  subtotal,
  totalTax,
  grandTotal,
  taxType = 'TAX',
  onExchangeRateChange,
  onApplyPriceToLineItem,
  className = '',
}) => {
  const [liveRates, setLiveRates] = useState<Record<string, number>>({});
  const [rate, setRate] = useState<number>(1.0);
  const [isCustomRate, setIsCustomRate] = useState<boolean>(false);
  const [customRateInput, setCustomRateInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [rateSource, setRateSource] = useState<string>('live-market');
  const [showMultiCurrency, setShowMultiCurrency] = useState<boolean>(false);
  const [showPriceCalculator, setShowPriceCalculator] = useState<boolean>(false);
  const [targetBaseAmount, setTargetBaseAmount] = useState<number>(10000);
  const [appliedNotification, setAppliedNotification] = useState<boolean>(false);

  const isCrossCurrency = invoiceCurrency !== baseCurrency;

  // Load exchange rate whenever invoiceCurrency or baseCurrency changes
  const loadExchangeRates = useCallback(async (forceRefresh = false) => {
    setIsLoading(true);
    try {
      const response = await fetchLiveExchangeRates(invoiceCurrency);
      if (response && response.rates) {
        setLiveRates(response.rates);
        setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
        setRateSource(response.source);

        const fetchedRate = response.rates[baseCurrency] || 1.0;
        if (!isCustomRate || forceRefresh) {
          setRate(fetchedRate);
          setCustomRateInput(fetchedRate.toString());
          if (forceRefresh) {
            setIsCustomRate(false);
          }
          if (onExchangeRateChange) {
            onExchangeRateChange(fetchedRate, false);
          }
        }
      }
    } catch (err) {
      console.error('Error fetching live rates:', err);
    } finally {
      setIsLoading(false);
    }
  }, [invoiceCurrency, baseCurrency, isCustomRate, onExchangeRateChange]);

  useEffect(() => {
    loadExchangeRates();
  }, [loadExchangeRates]);

  const handleCustomRateChange = (valStr: string) => {
    setCustomRateInput(valStr);
    const val = parseFloat(valStr);
    if (!isNaN(val) && val > 0) {
      setRate(val);
      setIsCustomRate(true);
      if (onExchangeRateChange) {
        onExchangeRateChange(val, true);
      }
    }
  };

  const handleResetToLiveRate = () => {
    setIsCustomRate(false);
    const liveRate = liveRates[baseCurrency] || 1.0;
    setRate(liveRate);
    setCustomRateInput(liveRate.toString());
    if (onExchangeRateChange) {
      onExchangeRateChange(liveRate, false);
    }
  };

  // Conversions into base currency
  const convertedSubtotal = subtotal * rate;
  const convertedTax = totalTax * rate;
  const convertedGrandTotal = grandTotal * rate;

  // Reciprocal rate (1 base = X invoice currency)
  const reciprocalRate = rate > 0 ? 1 / rate : 0;

  // Base price to invoice currency calculation
  const suggestedInvoicePrice = targetBaseAmount * reciprocalRate;

  const handleApplySuggestedPrice = () => {
    if (onApplyPriceToLineItem && suggestedInvoicePrice > 0) {
      onApplyPriceToLineItem(Math.round(suggestedInvoicePrice * 100) / 100);
      setAppliedNotification(true);
      setTimeout(() => setAppliedNotification(false), 2500);
    }
  };

  return (
    <div
      id="currency-converter-widget"
      className={`rounded-2xl border transition-all duration-200 ${
        isCrossCurrency
          ? 'bg-gradient-to-br from-indigo-50/70 via-white to-purple-50/40 border-indigo-200/90 shadow-xs'
          : 'bg-white border-slate-200 shadow-xs'
      } p-4 sm:p-5 space-y-4 ${className}`}
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              isCrossCurrency
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            <ArrowRightLeft className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
                Real-Time Currency Conversion
              </h3>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  isCustomRate
                    ? 'bg-amber-100 text-amber-800 border border-amber-200'
                    : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isCustomRate ? 'bg-amber-500' : 'bg-emerald-500 animate-pulse'
                  }`}
                />
                {isCustomRate ? 'Custom Rate Locked' : 'Live Market Rates'}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Invoice Currency: <span className="font-bold text-slate-800 font-mono">{invoiceCurrency}</span> → Business Base Currency:{' '}
              <span className="font-bold text-slate-800 font-mono">{baseCurrency}</span>
            </p>
          </div>
        </div>

        {/* Live Refresh Control */}
        <div className="flex items-center gap-2">
          {lastUpdated && (
            <span className="text-[10px] text-slate-400 hidden sm:inline-block">
              Updated {lastUpdated}
            </span>
          )}
          <button
            type="button"
            onClick={() => loadExchangeRates(true)}
            disabled={isLoading}
            title="Fetch Latest Market Rates"
            className="px-2.5 py-1.5 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold shadow-2xs flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-indigo-600 ${isLoading ? 'animate-spin' : ''}`} />
            <span className="text-[11px]">{isLoading ? 'Syncing...' : 'Refresh'}</span>
          </button>
        </div>
      </div>

      {/* Main Conversion Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Left: Rate & Quick Controls (5 cols) */}
        <div className="md:col-span-5 space-y-3 bg-white/90 p-3.5 rounded-xl border border-slate-200/90 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-600">Exchange Rate:</span>
            {isCustomRate && (
              <button
                type="button"
                onClick={handleResetToLiveRate}
                className="text-[10px] text-indigo-600 hover:text-indigo-800 font-semibold underline cursor-pointer"
              >
                Reset to Live Rate
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="flex-1 relative">
              <input
                type="number"
                step="0.0001"
                min="0"
                value={customRateInput}
                onChange={(e) => handleCustomRateChange(e.target.value)}
                className={`w-full pl-3 pr-14 py-2 rounded-xl text-slate-900 font-mono font-bold text-sm border focus:ring-2 focus:ring-indigo-500 transition-all ${
                  isCustomRate
                    ? 'bg-amber-50/60 border-amber-300'
                    : 'bg-slate-50 border-slate-200 focus:bg-white'
                }`}
              />
              <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-mono">
                {baseCurrency}
              </span>
            </div>
          </div>

          {/* Formulas & Reciprocal */}
          <div className="pt-2 border-t border-slate-100 space-y-1 text-[11px] text-slate-500 font-mono">
            <div className="flex justify-between">
              <span>1 {invoiceCurrency} =</span>
              <span className="font-bold text-slate-800">{rate.toFixed(4)} {baseCurrency}</span>
            </div>
            <div className="flex justify-between">
              <span>1 {baseCurrency} =</span>
              <span className="font-bold text-slate-800">{reciprocalRate.toFixed(6)} {invoiceCurrency}</span>
            </div>
          </div>
        </div>

        {/* Right: Equivalent Base Currency Valuation (7 cols) */}
        <div className="md:col-span-7 bg-white/90 p-3.5 rounded-xl border border-slate-200/90 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">
                Statutory Base Currency Equivalent ({baseCurrency})
              </span>
              <span className="text-[10px] text-indigo-600 font-semibold">
                {isCrossCurrency ? 'Multi-Currency Quote' : 'Base Match'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] text-slate-500 block">Subtotal</span>
                <span className="font-bold text-slate-900 font-mono truncate block">
                  {formatCurrency(convertedSubtotal, baseCurrency)}
                </span>
                <span className="text-[9px] text-slate-400 truncate block font-mono">
                  {formatCurrency(subtotal, invoiceCurrency)}
                </span>
              </div>

              <div className="p-2 bg-purple-50/60 rounded-xl border border-purple-100">
                <span className="text-[10px] text-purple-700 font-semibold block">{taxType} Tax</span>
                <span className="font-bold text-purple-900 font-mono truncate block">
                  {formatCurrency(convertedTax, baseCurrency)}
                </span>
                <span className="text-[9px] text-purple-500 truncate block font-mono">
                  {formatCurrency(totalTax, invoiceCurrency)}
                </span>
              </div>

              <div className="p-2 bg-indigo-50/80 rounded-xl border border-indigo-200">
                <span className="text-[10px] text-indigo-700 font-bold block">Base Grand Total</span>
                <span className="font-extrabold text-indigo-950 font-mono text-sm truncate block">
                  {formatCurrency(convertedGrandTotal, baseCurrency)}
                </span>
                <span className="text-[9px] text-indigo-600 truncate block font-mono">
                  {formatCurrency(grandTotal, invoiceCurrency)}
                </span>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-500 flex items-center justify-between pt-1 border-t border-slate-100">
            <span>
              {isCrossCurrency
                ? `Recording at 1 ${invoiceCurrency} = ${rate.toFixed(4)} ${baseCurrency} for statutory books.`
                : `Invoice is billed directly in workspace base currency (${baseCurrency}).`}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Expandable Tools */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {/* Toggle Price Suggester */}
        <button
          type="button"
          onClick={() => setShowPriceCalculator(!showPriceCalculator)}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
            showPriceCalculator
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
          }`}
        >
          <Coins className="w-3.5 h-3.5" />
          <span>Base Target Price Suggester</span>
          {showPriceCalculator ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </button>

        {/* Toggle Multi-Currency Comparator */}
        <button
          type="button"
          onClick={() => setShowMultiCurrency(!showMultiCurrency)}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
            showMultiCurrency
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Global Currencies Comparison</span>
          {showMultiCurrency ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </button>
      </div>

      {/* Price Calculator Sub-Panel */}
      {showPriceCalculator && (
        <div className="p-4 bg-white rounded-xl border border-indigo-100 space-y-3 animate-in fade-in-50 duration-200">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
              Target Earnings in Base Currency ({baseCurrency}) → Invoice Price ({invoiceCurrency})
            </span>
            <span className="text-[11px] text-slate-500">
              Helps you quote international clients accurately
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="w-full sm:w-64">
              <label className="block text-[10px] font-semibold text-slate-600 mb-1">
                Target Revenue in {baseCurrency}:
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  value={targetBaseAmount}
                  onChange={(e) => setTargetBaseAmount(Math.max(0, Number(e.target.value)))}
                  className="w-full pl-3 pr-12 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono font-bold text-xs"
                />
                <span className="absolute right-3 top-2 text-[10px] text-slate-400 font-bold">
                  {baseCurrency}
                </span>
              </div>
            </div>

            <div className="text-slate-400 font-bold hidden sm:block">→</div>

            <div className="flex-1 w-full flex items-center justify-between bg-indigo-50/80 p-2.5 rounded-xl border border-indigo-100">
              <div>
                <span className="text-[10px] text-indigo-700 font-semibold block">
                  Quote Unit Price in {invoiceCurrency}:
                </span>
                <span className="font-extrabold text-indigo-950 font-mono text-sm sm:text-base">
                  {formatCurrency(suggestedInvoicePrice, invoiceCurrency)}
                </span>
              </div>

              {onApplyPriceToLineItem && (
                <button
                  type="button"
                  onClick={handleApplySuggestedPrice}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-xs flex items-center gap-1 transition-all cursor-pointer"
                >
                  {appliedNotification ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Applied!</span>
                    </>
                  ) : (
                    <span>Insert into Line Item</span>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Multi-Currency Snapshot Panel */}
      {showMultiCurrency && (
        <div className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-2.5 animate-in fade-in-50 duration-200 text-xs">
          <span className="font-bold text-slate-800 text-[11px] block">
            Invoice Grand Total ({formatCurrency(grandTotal, invoiceCurrency)}) converted across major world currencies:
          </span>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
            {SUPPORTED_CURRENCIES.filter((c) => c.code !== invoiceCurrency).slice(0, 6).map((curr) => {
              const crossRate = liveRates[curr.code] || (CURRENCIES[curr.code]?.rateToUSD || 1.0);
              const convertedVal = grandTotal * (crossRate || 1.0);
              return (
                <div
                  key={curr.code}
                  className="p-2 rounded-xl bg-slate-50 border border-slate-200/80 text-center space-y-0.5"
                >
                  <div className="text-[10px] font-bold text-slate-600">{curr.code} ({curr.symbol})</div>
                  <div className="font-mono font-bold text-slate-900 text-xs">
                    {formatCurrency(convertedVal, curr.code)}
                  </div>
                  <div className="text-[9px] text-slate-400 font-mono">
                    1 {invoiceCurrency} = {crossRate.toFixed(2)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Statutory Cross-Border Compliance Note */}
      {isCrossCurrency && (
        <div className="flex items-start gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200/80 text-[11px] text-slate-600">
          <Info className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
          <span>
            <strong className="text-slate-800">Cross-Border Invoicing Rule:</strong> Under standard statutory tax rules (e.g. Rule 34 of Indian GST, EU VAT Directive, UK HMRC), currency exchange rates on export/import tax invoices should reflect the official central bank / customs reference rate on the date of time of supply.
          </span>
        </div>
      )}
    </div>
  );
};
