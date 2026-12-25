import { Github, MessageCircle, Heart } from 'lucide-react'
import logoImg from '../assets/images/masato-work.png'
import { useLang } from '../context/LanguageContext'

export default function Footer() {
  const { t } = useLang()
  const { footer, nav } = t

  const navLinks = [
    { label: nav.home,     href: '#hero' },
    { label: nav.about,    href: '#about' },
    { label: nav.projects, href: '#projects' },
    { label: nav.skills,   href: '#skills' },
    { label: nav.contact,  href: '#contact' },
  ]

  const scrollTo = (href) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="relative bg-dark-800/50 border-t border-dark-600/50">
      <div className="container-custom section-padding py-10">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img
                src={logoImg}
                alt="Masato Logo"
                className="h-9 w-9 rounded-full object-cover border border-primary-500/40 drop-shadow-[0_0_10px_rgba(59,130,246,0.3)]"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">{footer.tagline}</p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              {footer.nav_label}
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              {footer.social_label}
            </p>
            <div className="space-y-3">
              <a
                href="https://github.com/Colton-jameson"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group text-sm"
              >
                <Github size={16} className="group-hover:scale-110 transition-transform" />
                GitHub
              </a>
              <a
                href="https://discord.com/users/colton_0911"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-indigo-400 transition-colors group text-sm"
              >
                <MessageCircle size={16} className="group-hover:scale-110 transition-transform" />
                Discord
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-dark-500 to-transparent mb-6" />

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Masato. {footer.copyright}</p>
          <p className="flex items-center gap-1.5">
            {footer.made_with} <Heart size={13} className="text-red-400 fill-red-400" /> {footer.in}
          </p>
        </div>
      </div>
    </footer>
  )
}
