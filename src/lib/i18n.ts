import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from '@/locales/en.json'
import bn from '@/locales/bn.json'

export type Lang = 'en' | 'bn'
export type Content = typeof en
export const STORAGE_KEY = 'pm.lang'

// English is the default. The saved choice is applied after hydration (see I18nProvider)
// so the server HTML and the first client render always match.
if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: { en: { translation: en }, bn: { translation: bn } },
    lng: 'en',
    fallbackLng: 'en',
    supportedLngs: ['en', 'bn'],
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  })
}

export default i18n
