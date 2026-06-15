'use client'

import { motion } from 'framer-motion'
import { Phone, ChevronDown, Star, Shield, Zap, Award } from 'lucide-react'

const trustBadges = [
  { icon: Star,   label: '5/5 étoiles', sub: '47 avis vérifiés' },
  { icon: Shield, label: '100% garanti', sub: 'Satisfaction ou remboursé' },
  { icon: Zap,    label: 'Service mobile', sub: 'Nous venons chez vous' },
  { icon: Award,  label: 'Produits pro', sub: 'Marques premium' },
]

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] } }),
}

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-charcoal-950"
      aria-label="Section héro — CleanX Detailing"
    >
      {/* Background layers */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Radial gold glow */}
        <div className="absolute inset-0 bg-hero-radial" />
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(201,168,76,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-charcoal-950 to-transparent" />
        {/* Side radial accents */}
        <div className="absolute top-1/3 -left-32 w-96 h-96 rounded-full bg-gold-500/[0.04] blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-gold-500/[0.03] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto container-px w-full pt-28 pb-20">
        <div className="max-w-3xl">

          {/* Label */}
          <motion.div
            variants={fadeUp}
            custom={0}
            initial="hidden"
            animate="visible"
            className="section-label mb-6"
          >
            <span className="w-6 h-px bg-gold-500" aria-hidden="true" />
            Honfleur — Normandie
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            animate="visible"
            className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.08] text-balance mb-6"
          >
            Redonnez à votre{' '}
            <span className="shimmer-gold italic">véhicule</span>
            <br className="hidden sm:block" />
            {' '}l&apos;éclat qu&apos;il mérite
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            custom={0.2}
            initial="hidden"
            animate="visible"
            className="text-charcoal-300 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl"
          >
            Detailing automobile haut de gamme à domicile. Produits professionnels, techniques expertes, résultats spectaculaires — directement chez vous à Honfleur et en Normandie.
          </motion.p>

          {/* CTA group */}
          <motion.div
            variants={fadeUp}
            custom={0.3}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row gap-3 mb-10"
          >
            <a
              href="#contact"
              className="btn-primary text-base px-8 py-4 shadow-gold-md"
              aria-label="Obtenir un devis gratuit pour votre véhicule"
            >
              Obtenir un devis gratuit
            </a>
            <a
              href="tel:+33762906580"
              className="btn-secondary text-base px-8 py-4 flex items-center gap-2"
              aria-label="Appeler CleanX Detailing au 07 62 90 65 80"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              07 62 90 65 80
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={fadeUp}
            custom={0.4}
            initial="hidden"
            animate="visible"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {trustBadges.map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 glass-dark rounded-xl px-3 py-3 border-white/[0.06]"
                >
                  <div className="w-8 h-8 rounded-lg bg-gold-500/15 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-gold-400" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-white font-semibold text-xs leading-tight truncate">{label}</p>
                    <p className="text-charcoal-500 text-[10px] leading-tight truncate">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#avantages"
        aria-label="Découvrir nos avantages"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 1.2 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-charcoal-500 hover:text-gold-400 transition-colors duration-200 cursor-pointer"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase font-medium">Découvrir</span>
        <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
      </motion.a>
    </section>
  )
}
