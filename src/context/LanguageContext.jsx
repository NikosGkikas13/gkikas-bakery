import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../translations'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('el')
  const t = translations[lang]
  // screen readers and hyphenation follow the visible language
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
