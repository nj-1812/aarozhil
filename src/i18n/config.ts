import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { ALL_LANGUAGES } from '../data/languages';
import { dictionary } from '../data/translations';

// Construct i18next resources dynamically from our translation dictionary
const resources: Record<string, { translation: Record<string, string> }> = {};

ALL_LANGUAGES.forEach((lang) => {
  const langResources: Record<string, string> = {};
  Object.keys(dictionary).forEach((key) => {
    langResources[key] = dictionary[key][lang.code] || dictionary[key]['en'] || key;
  });
  resources[lang.code] = {
    translation: langResources,
  };
});

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false, // React handles XSS
  },
  react: {
    useSuspense: false,
  },
});

export default i18n;
