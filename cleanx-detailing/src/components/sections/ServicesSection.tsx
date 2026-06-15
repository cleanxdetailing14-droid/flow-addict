'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Droplets, Car, Layers, Shield, Palette, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Droplets,
    title: 'Nettoyage Intérieur',
    description:
      'Aspiration complète, nettoyage des plastiques, traitement cuir, désodorisation. Votre habitacle retrouve fraîcheur et éclat.',
    features: ['Aspiration 3 étapes', 'Shampoing moquettes et sièges', 'Traitement tableau de bord', 'Désodorisation professionnelle'],
    badge: 'Populaire',
  },
  {
    icon: Car,
    title: 'Nettoyage Extérieur',
    description:
      'Lavage doux sans contact, décontamination, séchage à la soufflette, finition à la main. Une peinture saine et brillante.',
    features: ['Pré-lavage mousse active', 'Lavage 2 seaux', 'Décontamination ferreuse', 'Séchage et protection'],
    badge: null,
  },
  {
    icon: Layers,
    title: 'Formule Complète',
    description:
      'Interior + exterior combinés. Le meilleur rapport qualité/prix pour un véhicule entièrement remis à neuf, intérieur et extérieur.',
    features: ['Tout le Nettoyage Intérieur', 'Tout le Nettoyage Extérieur', 'Vitres et chromes', 'Rapport détaillé inclus'],
    badge: 'Meilleur rapport Q/P',
  },
  {
    icon: Shield,
    title: 'Protection Céramique',
    description:
      'Coating céramique professionnel SiO2. Protection ultra-durable de 2 à 5 ans, facilité d\'entretien, éclat permanent.',
    features: ['Polissage préparatoire', 'Coating SiO2 professionnel', 'Hydrophobicité maximale', 'Garantie 2 à 5 ans'],
    badge: 'Premium',
  },
  {
    icon: Palette,
    title: 'Rénovation Esthétique',
    description:
      'Correction de peinture, retrait des swirls et rayures légères, polissage professionnel. Votre carrosserie comme sortie du showroom.',
    features: ['Décontamination complète', 'Correction une ou deux étapes', 'Polissage professionnel', 'Finition brillante ou mate'],
    badge: null,
  },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const item = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
}

export default function ServicesSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="services"
      ref={ref}
      className="section-padding bg-charcoal-50"
      aria-labelledby="services-heading"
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
            Nos prestations
            <span className="w-6 h-px bg-gold-500" aria-hidden="true" />
          </p>
          <h2 id="services-heading" className="section-title text-charcoal-900 mb-4">
            Des services taillés pour l&apos;excellence
          </h2>
          <p className="text-charcoal-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Chaque prestation est réalisée avec les meilleurs produits du marché et une attention méticuleuse aux détails.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map(({ icon: Icon, title, description, features, badge }) => (
            <motion.article
              key={title}
              variants={item}
              className="relative bg-white rounded-2xl border border-charcoal-100 overflow-hidden group
                         hover:border-gold-500/40 hover:shadow-gold-sm transition-all duration-300 cursor-default"
            >
              {badge && (
                <div className="absolute top-4 right-4 bg-gold-500 text-charcoal-950 text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full uppercase">
                  {badge}
                </div>
              )}

              {/* Gold top accent */}
              <div className="h-1 w-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

              <div className="p-6">
                <div className="w-12 h-12 rounded-xl bg-charcoal-900 group-hover:bg-gold-500 border border-charcoal-800 group-hover:border-gold-500 flex items-center justify-center mb-4 transition-all duration-300">
                  <Icon className="w-5 h-5 text-gold-400 group-hover:text-charcoal-950 transition-colors duration-300" aria-hidden="true" />
                </div>

                <h3 className="font-serif text-xl font-bold text-charcoal-900 mb-2">{title}</h3>
                <p className="text-charcoal-600 text-sm leading-relaxed mb-5">{description}</p>

                <ul className="space-y-2 mb-6" aria-label={`Inclus dans ${title}`}>
                  {features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-sm text-charcoal-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0" aria-hidden="true" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 hover:text-gold-500 cursor-pointer transition-colors duration-200 group/link"
                  aria-label={`Demander un devis pour ${title}`}
                >
                  Demander un devis
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-200" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}

          {/* Fleet card */}
          <motion.div
            variants={item}
            className="sm:col-span-2 lg:col-span-3 bg-charcoal-900 rounded-2xl border border-white/[0.08] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          >
            <div>
              <p className="text-gold-400 text-xs font-semibold tracking-wider uppercase mb-2">Flottes professionnelles</p>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-2">
                Vous gérez une flotte de véhicules ?
              </h3>
              <p className="text-charcoal-400 text-sm leading-relaxed max-w-xl">
                Contrats sur-mesure pour entreprises, agences de location, concessionnaires et flottes commerciales. Tarifs préférentiels et planning dédié.
              </p>
            </div>
            <a
              href="mailto:cleanxdetailing14@gmail.com"
              className="flex-shrink-0 btn-primary whitespace-nowrap"
              aria-label="Contacter CleanX Detailing pour une flotte professionnelle"
            >
              Nous contacter
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
