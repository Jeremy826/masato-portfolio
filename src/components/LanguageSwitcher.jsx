import { motion, AnimatePresence } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

const languages = [
  { code: 'es', flag: '🇪🇸', label: 'ES' },
  { code: 'en', flag: '🇬🇧', label: 'EN' },
]

export default function LanguageSwitcher() {
  const { lang, setLang } = useLang()

  return (
    <div className="flex items-center bg-dark-700/80 border border-dark-500/60 rounded-full p-0.5 gap-0.5">
      {languages.map(({ code, flag, label }) => {
        const isActive = lang === code
        return (
          <button
            key={code}
            onClick={() => setLang(code)}
            title={code === 'es' ? 'Español' : 'English'}
            className="relative flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition-colors duration-200 focus:outline-none"
            aria-pressed={isActive}
          >
            {isActive && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 bg-primary-600 rounded-full"
                transition={{ type: 'spring', bounce: 0.3, duration: 0.4 }}
              />
            )}
            <span className="relative z-10 text-sm leading-none">{flag}</span>
            <span
              className={`relative z-10 transition-colors duration-200 ${
                isActive ? 'text-white' : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
