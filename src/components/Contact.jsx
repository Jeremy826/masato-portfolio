import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Github, MessageCircle, Send, MapPin, ExternalLink, CheckCircle, AlertCircle, Loader } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

const CONTACT_EMAIL = 'coltonjameson0911@gmail.com'

const socials = [
  {
    name: 'GitHub',
    handle: '@Colton-jameson',
    url: 'https://github.com/Colton-jameson',
    icon: Github,
    color: 'hover:border-gray-400/50 hover:text-white',
    bg: 'hover:bg-gray-800/50',
  },
  {
    name: 'Discord',
    handle: 'colton_0911',
    url: 'https://discord.com/users/colton_0911',
    icon: MessageCircle,
    color: 'hover:border-indigo-500/50 hover:text-indigo-400',
    bg: 'hover:bg-indigo-500/5',
  },
]

export default function Contact() {
  const { t } = useLang()
  const { contact } = t
  const ref = useRef(null)
  const formRef = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent' | 'error'

  const handleChange = (e) =>
    setFormState((s) => ({ ...s, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${formState.name}`)
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    )

    setStatus('sent')
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    setTimeout(() => setStatus('idle'), 5000)
  }

  const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section id="contact" className="relative bg-dark-900 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-64 bg-primary-600/5 blur-3xl" />
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="container-custom section-padding relative z-10" ref={ref}>
        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-400 font-mono text-sm mb-3 tracking-widest uppercase">
            {contact.tag}
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">{contact.title}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-xl mx-auto">{contact.subtitle}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-6"
          >
            {/* Ubicación */}
            <motion.div variants={itemVariants} className="glass-card p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-600/20 rounded-xl flex items-center justify-center">
                  <MapPin size={18} className="text-primary-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">{contact.location_label}</p>
                  <p className="text-white font-medium">{contact.location}</p>
                </div>
              </div>
            </motion.div>

            {/* Redes */}
            <motion.div variants={itemVariants}>
              <p className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">
                {contact.socials_label}
              </p>
              <div className="space-y-3">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`glass-card p-4 flex items-center justify-between border border-dark-600/50 transition-all duration-300 ${s.color} ${s.bg} group`}
                  >
                    <div className="flex items-center gap-3">
                      <s.icon size={20} />
                      <div>
                        <p className="font-medium text-sm">{s.name}</p>
                        <p className="text-xs text-gray-500">{s.handle}</p>
                      </div>
                    </div>
                    <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Disponibilidad */}
            <motion.div variants={itemVariants} className="glass-card p-5 border border-accent-500/20">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-500" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{contact.available_title}</p>
                  <p className="text-xs text-gray-400">{contact.available_sub}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Formulario */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm text-gray-400 mb-1.5 font-medium">
                  {contact.form.name}
                </label>
                <input
                  id="name" name="name" type="text" required
                  value={formState.name} onChange={handleChange}
                  placeholder={contact.form.name_placeholder}
                  className="w-full bg-dark-700 border border-dark-500 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-colors text-sm"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-gray-400 mb-1.5 font-medium">
                  {contact.form.email}
                </label>
                <input
                  id="email" name="email" type="email" required
                  value={formState.email} onChange={handleChange}
                  placeholder={contact.form.email_placeholder}
                  className="w-full bg-dark-700 border border-dark-500 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-colors text-sm"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm text-gray-400 mb-1.5 font-medium">
                  {contact.form.message}
                </label>
                <textarea
                  id="message" name="message" required rows={5}
                  value={formState.message} onChange={handleChange}
                  placeholder={contact.form.message_placeholder}
                  className="w-full bg-dark-700 border border-dark-500 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-colors text-sm resize-none"
                />
              </div>
              {status === 'sent' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 text-sm"
                >
                  <CheckCircle size={18} className="shrink-0" />
                  <span>{contact.form.sent}</span>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm"
                >
                  <AlertCircle size={18} className="shrink-0" />
                  <span>{contact.form.error}</span>
                </motion.div>
              )}

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: status === 'sending' ? 1 : 1.02 }}
                whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
                className={`w-full btn-primary justify-center text-sm disabled:opacity-60 disabled:cursor-not-allowed ${
                  status === 'sent' ? 'from-accent-600 to-accent-700' : ''
                }`}
              >
                {status === 'sending' ? (
                  <>
                    <Loader size={16} className="animate-spin" />
                    {contact.form.sending}
                  </>
                ) : status === 'sent' ? (
                  <>
                    <CheckCircle size={16} />
                    {contact.form.sent}
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    {contact.form.send}
                  </>
                )}
              </motion.button>

              {contact.form.direct_hint && (
                <p className="text-center text-xs text-gray-500 pt-1">
                  {contact.form.direct_hint}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
