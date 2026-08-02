import { LanguageCode } from '../types';

export interface LanguageInfo {
  code: LanguageCode;
  name: string;
  nativeName: string;
  speechCode: string;
  isRTL?: boolean;
  script?: string;
}

export const ALL_LANGUAGES: LanguageInfo[] = [
  { code: 'en', name: 'English', nativeName: 'English', speechCode: 'en-IN', script: 'Latin' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া', speechCode: 'as-IN', script: 'Bengali-Assamese' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', speechCode: 'bn-IN', script: 'Bengali' },
  { code: 'brx', name: 'Bodo', nativeName: 'बर’', speechCode: 'hi-IN', script: 'Devanagari' },
  { code: 'doi', name: 'Dogri', nativeName: 'डोगरी', speechCode: 'hi-IN', script: 'Devanagari' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', speechCode: 'gu-IN', script: 'Gujarati' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', speechCode: 'hi-IN', script: 'Devanagari' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', speechCode: 'kn-IN', script: 'Kannada' },
  { code: 'ks', name: 'Kashmiri', nativeName: 'کٲشُر / कॉशुर', speechCode: 'ks-IN', isRTL: true, script: 'Perso-Arabic / Devanagari' },
  { code: 'kok', name: 'Konkani', nativeName: 'कोंकणी', speechCode: 'kok-IN', script: 'Devanagari' },
  { code: 'mai', name: 'Maithili', nativeName: 'मैथिली', speechCode: 'hi-IN', script: 'Devanagari' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', speechCode: 'ml-IN', script: 'Malayalam' },
  { code: 'mni', name: 'Manipuri', nativeName: 'மৈতৈলোன / Meitei', speechCode: 'bn-IN', script: 'Bengali / Meitei Mayek' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', speechCode: 'mr-IN', script: 'Devanagari' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली', speechCode: 'ne-NP', script: 'Devanagari' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', speechCode: 'or-IN', script: 'Odia' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', speechCode: 'pa-IN', script: 'Gurmukhi' },
  { code: 'sa', name: 'Sanskrit', nativeName: 'संस्कृतम्', speechCode: 'sa-IN', script: 'Devanagari' },
  { code: 'sat', name: 'Santali', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ', speechCode: 'hi-IN', script: 'Ol Chiki' },
  { code: 'sd', name: 'Sindhi', nativeName: 'سنڌي / सिन्धी', speechCode: 'sd-IN', isRTL: true, script: 'Perso-Arabic / Devanagari' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', speechCode: 'ta-IN', script: 'Tamil' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', speechCode: 'te-IN', script: 'Telugu' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', speechCode: 'ur-IN', isRTL: true, script: 'Nastaliq / Perso-Arabic' },
];

export function getLanguageInfo(code: LanguageCode): LanguageInfo {
  return ALL_LANGUAGES.find((l) => l.code === code) || ALL_LANGUAGES[0];
}

export function formatIndianCurrency(amount: number, langCode: LanguageCode = 'en'): string {
  try {
    const localeMap: Record<string, string> = {
      en: 'en-IN',
      hi: 'hi-IN',
      ta: 'ta-IN',
      te: 'te-IN',
      bn: 'bn-IN',
      gu: 'gu-IN',
      mr: 'mr-IN',
      kn: 'kn-IN',
      ml: 'ml-IN',
      pa: 'pa-IN',
      or: 'or-IN',
      as: 'as-IN',
      ur: 'ur-IN',
    };
    const locale = localeMap[langCode] || 'en-IN';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  } catch (e) {
    return `₹${amount.toLocaleString('en-IN')}`;
  }
}

export function formatIndianNumber(val: number, langCode: LanguageCode = 'en'): string {
  try {
    const localeMap: Record<string, string> = {
      en: 'en-IN',
      hi: 'hi-IN',
      ta: 'ta-IN',
      te: 'te-IN',
      bn: 'bn-IN',
      gu: 'gu-IN',
      mr: 'mr-IN',
      kn: 'kn-IN',
      ml: 'ml-IN',
      pa: 'pa-IN',
      or: 'or-IN',
      as: 'as-IN',
      ur: 'ur-IN',
    };
    const locale = localeMap[langCode] || 'en-IN';
    return new Intl.NumberFormat(locale).format(val);
  } catch (e) {
    return val.toLocaleString('en-IN');
  }
}

export function formatIndianDate(dateStr: string, langCode: LanguageCode = 'en'): string {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const localeMap: Record<string, string> = {
      en: 'en-IN',
      hi: 'hi-IN',
      ta: 'ta-IN',
      te: 'te-IN',
      bn: 'bn-IN',
      gu: 'gu-IN',
      mr: 'mr-IN',
      kn: 'kn-IN',
      ml: 'ml-IN',
      pa: 'pa-IN',
      or: 'or-IN',
      as: 'as-IN',
      ur: 'ur-IN',
    };
    const locale = localeMap[langCode] || 'en-IN';
    return d.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
  } catch (e) {
    return dateStr;
  }
}
