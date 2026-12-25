import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Github, MessageCircle, Sparkles } from 'lucide-react'
import profileImg from '../assets/images/masato-work.png'
import { useLang } from '../context/LanguageContext'

function TypewriterText({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  // Reset typewriter when roles list changes
  useEffect(() => {
    setRoleIndex(0)
    setDisplayed('')
    setTyping(true)
  }, [roles])

  useEffect(() => {
    const current = roles[roleIndex] || ''
    let timeout

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
      } else {
        timeout = setTimeout(() => setTyping(false), 1800)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
      } else {
        setRoleIndex((i) => (i + 1) % roles.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIndex, roles])

  return (
    <p className="text-xl sm:text-2xl font-mono text-gray-300">
      <span className="text-accent-400">&gt;</span> {displayed}
      <span className="inline-block w-0.5 h-5 bg-primary-400 ml-0.5 animate-pulse align-middle" />
    </p>
  )
}

export default function Hero() {
  const { t } = useLang()
  const roles = t.hero.roles

  const scrollToAbout = () =>
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-dark-900"
    >
      {/* Fondo */}
      <div className="absolute inset-0 bg-grid opacity-100" />
      <div className="absolute inset-0 bg-hero-gradient" />

      {/* Esferas decorativas */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full bg-primary-600/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-accent-500/8 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container-custom section-padding relative z-10 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          {/* Texto */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge disponible */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600/10 border border-primary-500/20 rounded-full text-primary-400 text-sm font-medium mb-6"
            >
              <Sparkles size={14} />
              {t.hero.available}
            </motion.div>

            {/* Nombre */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
            >
              {t.hero.greeting}{' '}
              <span className="gradient-text block sm:inline">Masato</span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="h-10 mb-6"
            >
              <TypewriterText roles={roles} />
            </motion.div>

            {/* Descripción */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="text-gray-400 text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8"
            >
              {t.hero.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={() =>
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="btn-primary"
              >
                {t.hero.cta_projects}
              </button>
              <button
                onClick={() =>
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="btn-secondary"
              >
                {t.hero.cta_contact}
              </button>
            </motion.div>

            {/* Redes */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex gap-4 mt-8 justify-center lg:justify-start"
            >
              <a
                href="https://github.com/Colton-jameson"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
              >
                <Github size={20} className="group-hover:scale-110 transition-transform" />
                <span className="text-sm">GitHub</span>
              </a>
              <a
                href="https://discord.com/users/colton_0911"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-indigo-400 transition-colors group"
              >
                <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
                <span className="text-sm">Discord</span>
              </a>
            </motion.div>
          </div>

          {/* Foto */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.7, type: 'spring' }}
            className="relative flex-shrink-0"
          >
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-dashed border-primary-500/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{ margin: '-12px' }}
            />
            <motion.div
              className="absolute inset-0 rounded-full border border-accent-500/20"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              style={{ margin: '-24px' }}
            />
            <div className="absolute inset-0 rounded-full bg-primary-500/20 blur-2xl scale-110" />
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-primary-500/40 shadow-2xl shadow-primary-500/20 bg-dark-800">
              <img
                src={profileImg}
                alt="Masato"
                className="w-full h-full object-cover object-center scale-105 hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Badge flotante inferior */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -right-4 bg-dark-800/90 backdrop-blur-md border border-dark-600 rounded-xl px-4 py-2 shadow-xl"
            >
              <p className="text-xs text-gray-400">{t.hero.badge_stack_label}</p>
              <p className="text-sm font-semibold text-white">{t.hero.badge_stack_value}</p>
            </motion.div>

            {/* Badge flotante superior */}
            <motion.div
              animate={{ y: [4, -4, 4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -left-4 bg-dark-800/90 backdrop-blur-md border border-dark-600 rounded-xl px-4 py-2 shadow-xl"
            >
              <p className="text-xs text-gray-400">{t.hero.badge_exp_label}</p>
              <p className="text-sm font-semibold text-accent-400">{t.hero.badge_exp_value}</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          onClick={scrollToAbout}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-primary-400 transition-colors"
        >
          <span className="text-xs font-medium tracking-widest uppercase">{t.hero.scroll}</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ArrowDown size={18} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  )
}
