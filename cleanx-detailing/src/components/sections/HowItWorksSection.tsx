'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MessageCircle, Search, Wrench, CheckCircle2 } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Prise de contact',
    description:
      'Appelez-nous ou remplissez le formulaire. Décrivez votre véhicule et vos besoins. Réponse garantie sous 24h.',
    cta: 'Nous appeler',
    ctaHref: 'tel:+33762906580',
  },
  {
    number: '02',
    icon: Search,
    title: 'Diagnostic gratuit',
    description:
      'Nous évaluons l\'état de votre véhicule et vous proposons les prestations les plus adaptées, avec un devis transparent.',
    cta: null,
    ctaHref: null,
  },
  {
    number: '03',
    icon: Wrench,
    title: 'Intervention',
    description:
      'Nous intervenons à l\'heure convenue, avec tout notre matériel. Durée selon la prestation : 2h à une journée.',
    cta: null,
    ctaHref: null,
  },
  {
    number: '04',
    icon: CheckCircle2,
    title: 'Livraison',
    description:
      'Votre véhicule vous est rendu dans un état exceptionnel. Nous faisons le tour ensemble et vous remettons un rapport.',
    cta: null,
    ctaHref: null,
  },
]

export default function HowItWorksSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="processus"
      ref={ref}
      className="section-padding bg-white"
      aria-labelledby="process-heading"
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
            Processus
            <span className="w-6 h-px bg-gold-500" aria-hidden="true" />
          </p>
          <h2 id="process-heading" className="section-title text-charcoal-900 mb-4">
            Simple, transparent, efficace
          </h2>
          <p className="text-charcoal-600 text-lg max-w-2xl mx-auto leading-relaxed">
            De la prise de contact à la livraison de votre véhicule, nous vous accompagnons à chaque étape.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
          {steps.map(({ number, icon: Icon, title, description, cta, ctaHref }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative flex flex-col items-center text-center lg:px-6"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-10 left-1/2 w-full h-px border-t border-dashed border-gold-500/30"
                  style={{ left: '50%', right: '-50%', top: '2.5rem' }}
                  aria-hidden="true"
                />
              )}

              {/* Number + icon */}
              <div className="relative mb-5">
                <div className="w-20 h-20 rounded-full bg-charcoal-950 border-2 border-gold-500/30 flex items-center justify-center shadow-gold-sm">
                  <Icon className="w-7 h-7 text-gold-400" aria-hidden="true" />
                </div>
                <span
                  className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gold-500 text-charcoal-950 text-xs font-bold flex items-center justify-center"
                  aria-hidden="true"
                >
                  {number}
                </span>
              </div>

              <h3 className="font-serif text-lg font-bold text-charcoal-900 mb-2">{title}</h3>
              <p className="text-charcoal-600 text-sm leading-relaxed mb-4">{description}</p>

              {cta && ctaHref && (
                <a
                  href={ctaHref}
                  className="text-sm font-semibold text-gold-600 hover:text-gold-500 transition-colors duration-200 cursor-pointer"
                  aria-label={cta}
                >
                  {cta} →
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-14"
        >
          <a
            href="#contact"
            className="btn-primary text-base px-8 py-4"
            aria-label="Réserver votre intervention maintenant"
          >
            Réserver mon intervention
          </a>
        </motion.div>
      </div>
    </section>
  )
}
