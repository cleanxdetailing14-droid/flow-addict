'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react'
import ContactForm from '@/components/ui/ContactForm'

const contactInfo = [
  {
    icon: Phone,
    label: 'Téléphone',
    value: '07 62 90 65 80',
    href: 'tel:+33762906580',
    sub: 'Lun — Sam, 8h — 19h',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'cleanxdetailing14@gmail.com',
    href: 'mailto:cleanxdetailing14@gmail.com',
    sub: 'Réponse sous 24h',
  },
  {
    icon: MapPin,
    label: 'Zone d\'intervention',
    value: 'Honfleur & Normandie',
    href: null,
    sub: 'Rayon 60 km — à domicile',
  },
  {
    icon: Clock,
    label: 'Horaires',
    value: 'Lun — Sam : 8h — 19h',
    href: null,
    sub: 'Dimanche sur rendez-vous',
  },
]

export default function CTASection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="contact"
      ref={ref}
      className="section-padding bg-charcoal-950 relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Background accents */}
      <div aria-hidden="true">
        <div className="absolute inset-0 bg-hero-radial opacity-60" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'linear-gradient(rgba(201,168,76,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto container-px">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label justify-center mb-4">
            <span className="w-6 h-px bg-gold-500" aria-hidden="true" />
            Devis gratuit
            <span className="w-6 h-px bg-gold-500" aria-hidden="true" />
          </p>
          <h2 id="cta-heading" className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            Votre véhicule mérite le meilleur.<br className="hidden sm:block" />
            <span className="shimmer-gold italic">Contactez-nous.</span>
          </h2>
          <p className="text-charcoal-400 text-lg max-w-xl mx-auto leading-relaxed">
            Devis gratuit et sans engagement sous 24h. Ou appelez directement pour un rendez-vous rapide.
          </p>
        </motion.div>

        {/* Quick phone CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center mb-12"
        >
          <a
            href="tel:+33762906580"
            className="group inline-flex items-center gap-3 bg-gold-500 hover:bg-gold-400 text-charcoal-950 rounded-2xl px-6 py-4 shadow-gold-lg transition-all duration-200 cursor-pointer"
            aria-label="Appeler CleanX Detailing maintenant au 07 62 90 65 80"
          >
            <div className="w-10 h-10 rounded-xl bg-charcoal-950/15 flex items-center justify-center">
              <Phone className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="text-left">
              <p className="text-xs font-medium opacity-70 leading-none mb-0.5">Appel immédiat</p>
              <p className="font-bold text-xl leading-none">07 62 90 65 80</p>
            </div>
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Separator */}
        <div className="flex items-center gap-4 mb-12" aria-hidden="true">
          <div className="flex-1 h-px bg-white/[0.08]" />
          <span className="text-charcoal-500 text-sm">ou remplissez le formulaire</span>
          <div className="flex-1 h-px bg-white/[0.08]" />
        </div>

        {/* 2-col layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">

          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            <div>
              <h3 className="font-serif text-xl font-bold text-white mb-1">Nous contacter</h3>
              <p className="text-charcoal-400 text-sm">Toutes vos questions, devis et réservations.</p>
            </div>

            <ul className="space-y-3">
              {contactInfo.map(({ icon: Icon, label, value, href, sub }) => (
                <li key={label}>
                  <div className="flex items-center gap-3 glass-dark rounded-xl px-4 py-3.5">
                    <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-gold-400" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-charcoal-500 text-[10px] uppercase tracking-wider font-medium">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          className="text-white font-medium text-sm hover:text-gold-400 transition-colors duration-200 cursor-pointer truncate block"
                          aria-label={`${label}: ${value}`}
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-white font-medium text-sm truncate">{value}</p>
                      )}
                      <p className="text-charcoal-500 text-xs">{sub}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Urgency */}
            <div className="bg-gold-500/10 border border-gold-500/20 rounded-xl px-4 py-3">
              <p className="text-gold-400 text-xs font-semibold uppercase tracking-wider mb-1">
                Disponibilités limitées
              </p>
              <p className="text-charcoal-300 text-sm">
                Les créneaux se remplissent vite. Réservez dès maintenant pour garantir votre date.
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3 bg-white rounded-2xl p-6 sm:p-8 shadow-premium"
          >
            <h3 className="font-serif text-xl font-bold text-charcoal-900 mb-1">Demande de devis gratuit</h3>
            <p className="text-charcoal-500 text-sm mb-6">Réponse garantie sous 24h ouvrées.</p>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
