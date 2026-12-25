import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ExternalLink, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

// ArteOtavalo images
import shasha1 from '../assets/images/shasha1.png'
import shasha2 from '../assets/images/shasha2.png'
import shasha3 from '../assets/images/shasha3.png'
import shasha4 from '../assets/images/shasha4.png'
import shasha5 from '../assets/images/shasha5.png'

// EncoderGoti images
import encoder1 from '../assets/images/encoder1.png'
import encoder2 from '../assets/images/encoder2.png'
import encoder3 from '../assets/images/encoder3.png'
import encoder4 from '../assets/images/encoder4.png'
import encoder5 from '../assets/images/encoder5.png'
import encoder6 from '../assets/images/encoder6.png'

// Static data (URLs, images, tech, styles)
const projectsBase = [
  {
    id: 1,
    title: 'ArteOtavalo',
    url: 'https://www.arteotavalo.com',
    tech: ['Node.js', 'Express', 'Supabase', 'CSS3', 'Bun'],
    images: [shasha1, shasha2, shasha3, shasha4, shasha5],
    gradient: 'from-amber-500/20 to-orange-600/20',
    borderColor: 'border-amber-500/30',
    accentColor: 'text-amber-400',
    badgeColor: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
  },
  {
    id: 2,
    title: 'EncoderGoti',
    url: 'https://encodergoti.netlify.app/',
    tech: ['React Native', 'Expo', 'Node.js', 'Express', 'Supabase', 'Bun', 'Tailwind'],
    images: [encoder1, encoder2, encoder3, encoder4, encoder5, encoder6],
    gradient: 'from-primary-500/20 to-violet-600/20',
    borderColor: 'border-primary-500/30',
    accentColor: 'text-primary-400',
    badgeColor: 'bg-primary-500/10 border-primary-500/30 text-primary-400',
  },
]

function ImageGallery({ images, title }) {
  const [current, setCurrent] = useState(0)
  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length)
  const next = () => setCurrent((c) => (c + 1) % images.length)

  return (
    <div className="relative w-full aspect-video bg-dark-900 rounded-xl overflow-hidden group">
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={images[current]}
          alt={`${title} screenshot ${current + 1}`}
          className="w-full h-full object-cover"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        />
      </AnimatePresence>
      {images.length > 1 && (
        <>
          <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 hover:bg-black/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white" aria-label="Previous">
            <ChevronLeft size={16} />
          </button>
          <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 hover:bg-black/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white" aria-label="Next">
            <ChevronRight size={16} />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`w-1.5 h-1.5 rounded-full transition-all ${i === current ? 'bg-white w-3' : 'bg-white/40'}`} aria-label={`Image ${i + 1}`} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function ProjectModal({ project, translated, onClose }) {
  const { t } = useLang()
  const { projects } = t
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ type: 'spring', bounce: 0.25 }}
        className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className={`text-xs font-medium px-2 py-1 rounded-full border ${project.badgeColor} mb-2 inline-block`}>
              {translated.tag}
            </span>
            <h3 className="text-2xl font-bold text-white">{project.title}</h3>
            <p className={`text-sm ${project.accentColor}`}>{translated.subtitle}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-dark-600 rounded-lg transition-colors text-gray-400 hover:text-white" aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <ImageGallery images={project.images} title={project.title} />
        <p className="text-gray-300 mt-5 leading-relaxed">{translated.description}</p>

        <div className="mt-5">
          <p className="text-sm font-semibold text-gray-400 mb-3">{projects.features_label}</p>
          <ul className="space-y-2">
            {translated.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-400 flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <p className="text-sm font-semibold text-gray-400 mb-3">{projects.tech_label}</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span key={tech} className="tech-badge text-xs py-1 px-3">{tech}</span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1 justify-center">
            <ExternalLink size={16} />
            {projects.see_project}
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const { t } = useLang()
  const { projects } = t
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [selected, setSelected] = useState(null)

  // Merge static base with translated texts
  const mergedProjects = projectsBase.map((p, i) => ({
    ...p,
    ...projects.items[i],
  }))

  return (
    <section id="projects" className="relative bg-dark-800/30 overflow-hidden">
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
            {projects.tag}
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">{projects.title}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {mergedProjects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`project-card group bg-gradient-to-br ${project.gradient} border ${project.borderColor}`}
            >
              {/* Preview */}
              <div className="relative w-full aspect-video bg-dark-900 rounded-xl overflow-hidden mb-5">
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent" />
                <span className={`absolute top-3 left-3 text-xs font-medium px-2 py-1 rounded-full border ${project.badgeColor}`}>
                  {project.tag}
                </span>
              </div>

              {/* Contenido */}
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className={`text-sm ${project.accentColor}`}>{project.subtitle}</p>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 hover:bg-dark-600 rounded-lg transition-colors text-gray-400 hover:text-white"
                  aria-label={`Open ${project.title}`}
                >
                  <ExternalLink size={18} />
                </a>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.slice(0, 4).map((tech) => (
                  <span key={tech} className="tech-badge text-xs py-1 px-3">{tech}</span>
                ))}
                {project.tech.length > 4 && (
                  <span className="tech-badge text-xs py-1 px-3">+{project.tech.length - 4}</span>
                )}
              </div>

              <button
                onClick={() => setSelected(project)}
                className="w-full py-2.5 rounded-lg border border-dark-500 text-gray-300 hover:text-white hover:border-primary-500/50 hover:bg-primary-600/10 transition-all duration-300 text-sm font-medium"
              >
                {projects.see_details}
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <ProjectModal
            project={selected}
            translated={projects.items[projectsBase.findIndex((p) => p.id === selected.id)]}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
