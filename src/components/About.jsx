import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BrainCircuit, PlugZap, Workflow, CodeXml, Server, Globe } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

const highlightIcons = [BrainCircuit, PlugZap, Workflow, CodeXml, Server, Globe]
const highlightColors = [
  'from-primary-500 to-primary-700',
  'from-accent-500 to-accent-600',
  'from-purple-500 to-purple-700',
  'from-emerald-500 to-teal-700',
  'from-sky-500 to-blue-700',
  'from-orange-500 to-amber-700',
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

// Renders the paragraph with inline <strong>, <accent> and <green> markers
function RichText({ text, className }) {
  // Split by simple markers to avoid dangerouslySetInnerHTML
  const parts = text.split(/(<strong>.*?<\/strong>|<accent>.*?<\/accent>|<green>.*?<\/green>)/g)
  return (
    <p className={className}>
      {parts.map((part, i) => {
        if (part.startsWith('<strong>'))
          return <span key={i} className="text-white font-semibold">{part.replace(/<\/?strong>/g, '')}</span>
        if (part.startsWith('<accent>'))
          return <span key={i} className="text-primary-400 font-medium">{part.replace(/<\/?accent>/g, '')}</span>
        if (part.startsWith('<green>'))
          return <span key={i} className="text-accent-400 font-medium">{part.replace(/<\/?green>/g, '')}</span>
        return part
      })}
    </p>
  )
}

export default function About() {
  const { t } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const { about } = t

  return (
    <section id="about" className="relative bg-dark-800/30 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="container-custom section-padding relative z-10" ref={ref}>
        {/* Título */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <motion.p variants={itemVariants} className="text-primary-400 font-mono text-sm mb-3 tracking-widest uppercase">
            {about.tag}
          </motion.p>
          <motion.h2 variants={itemVariants} className="text-4xl sm:text-5xl font-bold text-white mb-4">
            {about.title}
          </motion.h2>
          <motion.div variants={itemVariants} className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {/* Intro */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.div variants={itemVariants}>
              <RichText text={about.p1} className="text-gray-300 text-lg sm:text-xl leading-relaxed mb-5 max-w-4xl" />
            </motion.div>
            <motion.p variants={itemVariants} className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8 max-w-4xl">
              {about.p2}
            </motion.p>

            {/* Stats */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10">
              {about.stats.map((stat) => (
                <div key={stat.label} className="glass-card px-3 py-5 sm:px-4 text-center border border-primary-500/10">
                  <p className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {about.highlights.map((item, i) => {
              const Icon = highlightIcons[i]
              return (
                <motion.div
                  key={item.title}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03, y: -4 }}
                  className="glass-card p-5 border border-dark-600/50 hover:border-primary-500/30 transition-all duration-300 cursor-default"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${highlightColors[i]} flex items-center justify-center mb-3 shadow-lg`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
