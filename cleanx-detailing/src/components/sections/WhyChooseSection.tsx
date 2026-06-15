'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Sparkles, Home, Shield, Microscope, Clock, Leaf,
} from 'lucide-react'

const benefits = [
  {
    icon: Sparkles,
    title: 'Résultats spectaculaires',
    description:
      'Chaque intervention révèle le vrai potentiel de votre véhicule. Peinture éclatante, intérieur impeccable, protection durable.',
  },
  {
    icon: Home,
    title: 'Service à domicile',
    description:
      'Nous nous déplaçons à votre domicile, sur votre lieu de travail ou partout en Normandie. Pas besoin de vous déplacer.',
  },
  {
    icon: Shield,
    title: 'Satisfaction garantie',
    description:
      'Votre satisfaction est notre priorité absolue. Si le résultat ne vous convient pas, nous revenons sans frais supplémentaires.',
  },
  {
    icon: Microscope,
    title: 'Produits professionnels',
    description:
      'Nous utilisons exclusivement des produits haut de gamme : Koch-Chemie, Gyeon, Meguiar\'s Pro. Qualité et respect de votre peinture.',
  },
  {
    icon: Clock,
    title: 'Ponctualité et rigueur',
    description:
      'Respect des rendez-vous, travail minutieux et soigné. Chaque détail compte — c\'est pour ça qu\'on l\'appelle detailing.',
  },
  {
    icon: Leaf,
    title: 'Éco-responsable',
    description:
      'Techniques low-water, produits biodégradables quand possible. Prendre soin de votre voiture sans maltraiter la planète.',
  },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
}

export default function WhyChooseSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="avantages-detail"
      ref={ref}
      className="section-padding bg-white"
      aria-labelledby="why-heading"
    >
      <div className="max-w-7xl mx-auto container-px">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label justify-center mb-4">
            <span className="w-6 h-px bg-gold-500" aria-hidden="true" />
            Pourquoi nous choisir
            <span className="w-6 h-px bg-gold-500" aria-hidden="true" />
          </p>
          <h2 id="why-heading" className="section-title text-charcoal-900 mb-4">
            L&apos;excellence au service de votre véhicule
          </h2>
          <p className="text-charcoal-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Chez CleanX Detailing, chaque intervention est une promesse : celle de rendre votre voiture plus belle qu&apos;elle ne l&apos;était.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {benefits.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={item}
              className="card-base p-6 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 group-hover:bg-gold-500/20 border border-gold-500/20 group-hover:border-gold-500/40 flex items-center justify-center mb-4 transition-all duration-300">
                <Icon className="w-5 h-5 text-gold-600" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg font-bold text-charcoal-900 mb-2">{title}</h3>
              <p className="text-charcoal-600 text-sm leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
