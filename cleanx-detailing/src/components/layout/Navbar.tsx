'use client'

import { useState, useEffect } from 'react'
import { Phone, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#processus', label: 'Comment ça marche' },
  { href: '#avis', label: 'Avis clients' },
  { href: '#faq', label: 'FAQ' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-charcoal-950/90 backdrop-blur-xl border-b border-white/[0.06] shadow-premium py-3'
          : 'bg-transparent py-5',
      )}
    >
      <div className="max-w-7xl mx-auto container-px flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group" aria-label="CleanX Detailing — Accueil">
          <div className="w-8 h-8 rounded-lg bg-gold-500 flex items-center justify-center shadow-gold-sm group-hover:shadow-gold-md transition-shadow duration-200">
            <span className="text-charcoal-950 font-bold text-xs tracking-wider font-sans">CX</span>
          </div>
          <div>
            <span className="text-white font-serif font-bold text-lg leading-none block">CleanX</span>
            <span className="text-gold-500 text-[10px] tracking-[0.25em] uppercase font-sans font-medium">Detailing</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Navigation principale">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/70 hover:text-white font-medium transition-colors duration-200 cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+33762906580"
            className="flex items-center gap-2 text-gold-400 hover:text-gold-300 transition-colors duration-200 cursor-pointer"
            aria-label="Appeler CleanX Detailing"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span className="text-sm font-semibold tracking-wide">07 62 90 65 80</span>
          </a>
          <a
            href="#contact"
            className="btn-primary text-sm px-5 py-2.5 animate-pulse-gold"
            aria-label="Demander un devis gratuit"
          >
            Devis gratuit
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors duration-200 cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-charcoal-950/95 backdrop-blur-xl border-t border-white/[0.06]">
          <nav className="max-w-7xl mx-auto container-px py-6 flex flex-col gap-4" aria-label="Menu mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-white font-medium py-2 transition-colors duration-200 cursor-pointer"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <a
                href="tel:+33762906580"
                className="flex items-center gap-2 text-gold-400 font-semibold cursor-pointer"
                aria-label="Appeler CleanX Detailing"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                07 62 90 65 80
              </a>
              <a href="#contact" className="btn-primary justify-center text-sm" onClick={() => setOpen(false)}>
                Devis gratuit
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
