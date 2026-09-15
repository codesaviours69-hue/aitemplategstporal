import React, { useState, useRef, useEffect } from 'react';
import {
  COUNTRY_DIAL_CODES,
  CountryDialCode,
  getCountryByDialCode,
} from '../../utils/countryCodes';
import { ChevronDown, Search, Check } from 'lucide-react';

interface PhoneInputProps {
  dialCode: string;
  onDialCodeChange: (dialCode: string) => void;
  phoneDigits: string;
  onPhoneDigitsChange: (digits: string) => void;
  label?: string;
  required?: boolean;
  id?: string;
  className?: string;
}

export const PhoneInput: React.FC<PhoneInputProps> = ({
  dialCode,
  onDialCodeChange,
  phoneDigits,
  onPhoneDigitsChange,
  label = 'Phone Number',
  required = false,
  id = 'phone-input',
  className = '',
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedCountry = getCountryByDialCode(dialCode);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isDropdownOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    } else {
      setSearchQuery('');
    }
  }, [isDropdownOpen]);

  const filteredCountries = COUNTRY_DIAL_CODES.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.dialCode.includes(searchQuery) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCountrySelect = (country: CountryDialCode) => {
    onDialCodeChange(country.dialCode);
    setIsDropdownOpen(false);
  };

  const handleDigitsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 10);
    onPhoneDigitsChange(cleaned);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Allow control keys: backspace, delete, tab, arrows, enter, copy/paste
    if (
      ['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter'].includes(
        e.key
      ) ||
      e.ctrlKey ||
      e.metaKey
    ) {
      return;
    }
    // Block non-digits
    if (!/^\d$/.test(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <div className={`space-y-1 ${className}`} id={id}>
      <div className="flex items-center justify-between">
        <label className="block text-xs sm:text-sm font-semibold text-slate-700">
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
        <span
          className={`text-[10px] font-mono font-medium ${
            phoneDigits.length === 10
              ? 'text-emerald-600 font-semibold'
              : phoneDigits.length > 0
              ? 'text-amber-600'
              : 'text-slate-400'
          }`}
        >
          {phoneDigits.length}/10 digits
        </span>
      </div>

      <div className="relative flex items-center rounded-xl border border-slate-200 bg-slate-50 focus-within:bg-white focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
        {/* Country Code Picker Button */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="h-10 px-2.5 sm:px-3 flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200/80 active:bg-slate-200 border-r border-slate-200 rounded-l-xl text-slate-800 font-medium text-xs sm:text-sm transition-colors cursor-pointer select-none"
            title="Select Country Dial Code"
          >
            <span className="text-base leading-none">{selectedCountry.flag}</span>
            <span className="font-mono font-bold text-slate-900">{selectedCountry.dialCode}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 transition-transform duration-200" />
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute left-0 top-full mt-1.5 z-50 w-64 sm:w-72 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
              {/* Search Bar */}
              <div className="p-2 border-b border-slate-100 bg-slate-50">
                <div className="relative flex items-center">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search country or code..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Country List */}
              <div className="max-h-56 overflow-y-auto divide-y divide-slate-50 p-1 text-xs">
                {filteredCountries.length > 0 ? (
                  filteredCountries.map((c) => {
                    const isSelected = c.dialCode === dialCode;
                    return (
                      <button
                        key={`${c.code}-${c.dialCode}`}
                        type="button"
                        onClick={() => handleCountrySelect(c)}
                        className={`w-full px-2.5 py-2 flex items-center justify-between rounded-lg transition-colors cursor-pointer text-left ${
                          isSelected
                            ? 'bg-indigo-50 text-indigo-900 font-semibold'
                            : 'hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate pr-2">
                          <span className="text-base leading-none">{c.flag}</span>
                          <span className="truncate">{c.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono">({c.code})</span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="font-mono font-bold text-slate-800">{c.dialCode}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-indigo-600" />}
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="p-4 text-center text-xs text-slate-400">
                    No matching countries found
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* 10-Digit Numeric Phone Input */}
        <input
          type="tel"
          inputMode="numeric"
          pattern="[0-9]{10}"
          maxLength={10}
          placeholder="9876543210 (10 digits)"
          value={phoneDigits}
          onChange={handleDigitsChange}
          onKeyDown={handleKeyDown}
          className="w-full h-10 px-3 bg-transparent text-slate-900 font-mono tracking-wider text-xs sm:text-sm focus:outline-hidden placeholder:text-slate-400 placeholder:tracking-normal placeholder:font-sans"
        />
      </div>

      {/* Validation Message */}
      {phoneDigits.length > 0 && phoneDigits.length < 10 && (
        <p className="text-[11px] text-amber-600 font-medium">
          Requires 10 digits ({10 - phoneDigits.length} remaining)
        </p>
      )}
    </div>
  );
};
