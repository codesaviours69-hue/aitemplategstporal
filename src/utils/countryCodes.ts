export interface CountryDialCode {
  code: string; // ISO 3166-1 alpha-2 code
  name: string; // Country Name
  dialCode: string; // E.164 dial code e.g. "+91"
  flag: string; // Emoji Flag
}

export const COUNTRY_DIAL_CODES: CountryDialCode[] = [
  { code: 'IN', name: 'India', dialCode: '+91', flag: '🇮🇳' },
  { code: 'US', name: 'United States', dialCode: '+1', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', dialCode: '+44', flag: '🇬🇧' },
  { code: 'AE', name: 'United Arab Emirates', dialCode: '+971', flag: '🇦🇪' },
  { code: 'SA', name: 'Saudi Arabia', dialCode: '+966', flag: '🇸🇦' },
  { code: 'CA', name: 'Canada', dialCode: '+1', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', dialCode: '+61', flag: '🇦🇺' },
  { code: 'SG', name: 'Singapore', dialCode: '+65', flag: '🇸🇬' },
  { code: 'DE', name: 'Germany', dialCode: '+49', flag: '🇩🇪' },
  { code: 'FR', name: 'France', dialCode: '+33', flag: '🇫🇷' },
  { code: 'QA', name: 'Qatar', dialCode: '+974', flag: '🇶🇦' },
  { code: 'OM', name: 'Oman', dialCode: '+968', flag: '🇴🇲' },
  { code: 'KW', name: 'Kuwait', dialCode: '+965', flag: '🇰🇼' },
  { code: 'BH', name: 'Bahrain', dialCode: '+973', flag: '🇧🇭' },
  { code: 'PK', name: 'Pakistan', dialCode: '+92', flag: '🇵🇰' },
  { code: 'BD', name: 'Bangladesh', dialCode: '+880', flag: '🇧🇩' },
  { code: 'NP', name: 'Nepal', dialCode: '+977', flag: '🇳🇵' },
  { code: 'LK', name: 'Sri Lanka', dialCode: '+94', flag: '🇱🇰' },
  { code: 'MY', name: 'Malaysia', dialCode: '+60', flag: '🇲🇾' },
  { code: 'ID', name: 'Indonesia', dialCode: '+62', flag: '🇮🇩' },
  { code: 'PH', name: 'Philippines', dialCode: '+63', flag: '🇵🇭' },
  { code: 'NZ', name: 'New Zealand', dialCode: '+64', flag: '🇳🇿' },
  { code: 'JP', name: 'Japan', dialCode: '+81', flag: '🇯🇵' },
  { code: 'CN', name: 'China', dialCode: '+86', flag: '🇨🇳' },
  { code: 'ZA', name: 'South Africa', dialCode: '+27', flag: '🇿🇦' },
  { code: 'NG', name: 'Nigeria', dialCode: '+234', flag: '🇳🇬' },
  { code: 'KE', name: 'Kenya', dialCode: '+254', flag: '🇰🇪' },
  { code: 'NL', name: 'Netherlands', dialCode: '+31', flag: '🇳🇱' },
  { code: 'CH', name: 'Switzerland', dialCode: '+41', flag: '🇨🇭' },
  { code: 'IT', name: 'Italy', dialCode: '+39', flag: '🇮🇹' },
  { code: 'ES', name: 'Spain', dialCode: '+34', flag: '🇪🇸' },
  { code: 'SE', name: 'Sweden', dialCode: '+46', flag: '🇸🇪' },
  { code: 'NO', name: 'Norway', dialCode: '+47', flag: '🇳🇴' },
  { code: 'DK', name: 'Denmark', dialCode: '+45', flag: '🇩🇰' },
  { code: 'IE', name: 'Ireland', dialCode: '+353', flag: '🇮🇪' },
  { code: 'BR', name: 'Brazil', dialCode: '+55', flag: '🇧🇷' },
  { code: 'MX', name: 'Mexico', dialCode: '+52', flag: '🇲🇽' },
  { code: 'TR', name: 'Turkey', dialCode: '+90', flag: '🇹🇷' },
  { code: 'EG', name: 'Egypt', dialCode: '+20', flag: '🇪🇬' },
  { code: 'TH', name: 'Thailand', dialCode: '+66', flag: '🇹🇭' },
  { code: 'VN', name: 'Vietnam', dialCode: '+84', flag: '🇻🇳' },
];

export const DEFAULT_DIAL_CODE = COUNTRY_DIAL_CODES[0]; // India (+91)

export function getCountryByCode(code?: string): CountryDialCode {
  if (!code) return DEFAULT_DIAL_CODE;
  const upper = code.toUpperCase();
  return (
    COUNTRY_DIAL_CODES.find((c) => c.code === upper) ||
    COUNTRY_DIAL_CODES.find((c) => c.dialCode === code) ||
    DEFAULT_DIAL_CODE
  );
}

export function getCountryByDialCode(dialCode?: string): CountryDialCode {
  if (!dialCode) return DEFAULT_DIAL_CODE;
  return COUNTRY_DIAL_CODES.find((c) => c.dialCode === dialCode) || DEFAULT_DIAL_CODE;
}

/**
 * Splits a full stored phone number (e.g. "+91 9876543210" or "+1 (555) 123-4567" or "9876543210")
 * into dialCode and 10 digits.
 */
export function splitPhoneNumber(
  fullPhone?: string,
  defaultCountryCode: string = 'IN'
): { dialCode: string; digits: string; countryCode: string } {
  if (!fullPhone) {
    const fallback = getCountryByCode(defaultCountryCode);
    return { dialCode: fallback.dialCode, digits: '', countryCode: fallback.code };
  }

  const trimmed = fullPhone.trim();

  // Check if starts with '+'
  if (trimmed.startsWith('+')) {
    // Sort dial codes by length descending to match +971 before +9 etc.
    const sortedCodes = [...COUNTRY_DIAL_CODES].sort((a, b) => b.dialCode.length - a.dialCode.length);
    for (const c of sortedCodes) {
      if (trimmed.startsWith(c.dialCode)) {
        const remaining = trimmed.slice(c.dialCode.length);
        const digits = remaining.replace(/\D/g, '').slice(0, 10);
        return { dialCode: c.dialCode, digits, countryCode: c.code };
      }
    }
  }

  // If no dial code was found, assume fallback country and strip all non-digits to max 10
  const fallback = getCountryByCode(defaultCountryCode);
  const digits = trimmed.replace(/\D/g, '').slice(0, 10);
  return { dialCode: fallback.dialCode, digits, countryCode: fallback.code };
}

/**
 * Formats country dial code + 10 digits into a clean E.164 styled string
 */
export function combinePhoneNumber(dialCode: string, digits: string): string {
  const cleanDigits = digits.replace(/\D/g, '').slice(0, 10);
  if (!cleanDigits) return '';
  return `${dialCode} ${cleanDigits}`;
}
