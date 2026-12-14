import { useEffect, useState } from 'react'
import { DEFAULT_LANGUAGE, translations } from '../i18n/index.js'
import { LanguageContext } from './languageStore.js'

const STORAGE_KEY = 'ajay-nikhila-wedding-lang'

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved && translations[saved]) {
      return saved
    }
  } catch {
    // Ignore storage access restrictions
  }
  return DEFAULT_LANGUAGE
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage access restrictions
    }

    const t = translations[lang] || translations[DEFAULT_LANGUAGE]
    document.documentElement.lang = lang
    document.title = t.meta.title
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', t.meta.description)
    }
  }, [lang])

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'te' : 'en'))
  }

  const value = {
    lang,
    setLang,
    toggleLanguage,
    t: translations[lang] || translations[DEFAULT_LANGUAGE],
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
