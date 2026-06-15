'use client'

import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    q: 'Combien coûte un service de detailing automobile à Honfleur ?',
    a: 'Nos tarifs varient selon la prestation et le type de véhicule. Un nettoyage intérieur commence à partir de 80€, un nettoyage extérieur à partir de 60€, et la formule complète à partir de 130€. La protection céramique et la rénovation esthétique font l\'objet d\'un devis personnalisé gratuit. Contactez-nous pour obtenir un tarif précis adapté à votre véhicule.',
  },
  {
    q: 'Combien de temps dure une prestation de detailing ?',
    a: 'La durée dépend de la prestation : un nettoyage intérieur prend entre 2h et 4h selon l\'état du véhicule. Un nettoyage extérieur dure 1h30 à 3h. La formule complète s\'étale sur une demi-journée à une journée complète. La protection céramique nécessite souvent une journée entière (préparation + application + temps de séchage).',
  },
  {
    q: 'Intervenez-vous vraiment à domicile ?',
    a: 'Absolument ! C\'est notre modèle de service principal. Nous nous déplaçons avec l\'intégralité de notre équipement (aspirateur professionnel, extracteur, polish machine, produits) directement chez vous, à votre travail ou à tout endroit de votre choix en Normandie. Vous n\'avez rien à faire — juste nous laisser votre véhicule.',
  },
  {
    q: 'Qu\'est-ce que la protection céramique et combien de temps dure-t-elle ?',
    a: 'La protection céramique (coating SiO2) est un revêtement nano-technologique appliqué sur la carrosserie. Elle crée une couche protectrice dure et hydrophobe qui repousse l\'eau, la saleté et les contaminants. Selon le produit et le nombre de couches, la durabilité varie de 2 à 5 ans. Votre voiture reste plus longtemps propre et brillante, et l\'entretien est considérablement simplifié.',
  },
  {
    q: 'La protection céramique peut-elle être appliquée sur une vieille voiture ?',
    a: 'Oui, mais une préparation adéquate est indispensable. Sur un véhicule âgé ou dont la peinture est abîmée, une correction de peinture (polissage) est nécessaire avant l\'application du coating. Cela assure une adhérence parfaite et un résultat optimal. Nous évaluons l\'état de votre peinture lors du diagnostic gratuit.',
  },
  {
    q: 'Quels types de véhicules traitez-vous ?',
    a: 'Nous traitons tous types de véhicules : citadines, berlines, SUV, 4x4, coupés, cabriolets, véhicules de luxe et sportifs. Nous intervenons également sur les véhicules de collection, les camping-cars, les bateaux et les motos sur demande. Pas de restriction — si vous avez un véhicule, nous pouvons l\'entretenir.',
  },
  {
    q: 'Les produits utilisés sont-ils sans danger pour la peinture et les matériaux ?',
    a: 'Absolument. Nous sélectionnons exclusivement des produits professionnels haut de gamme de marques reconnues (Koch-Chemie, Gyeon, Meguiar\'s Professional). Ils sont spécialement formulés pour respecter la peinture, les plastiques, le cuir et les vitres. Nous adaptons systématiquement les produits et les techniques au type de véhicule et aux matériaux présents.',
  },
  {
    q: 'Comment prendre rendez-vous ?',
    a: 'C\'est très simple : appelez-nous directement au 07 62 90 65 80, envoyez-nous un email à cleanxdetailing14@gmail.com, ou remplissez le formulaire de contact sur cette page. Nous vous rappelons sous 24h pour confirmer le rendez-vous et vous donner toutes les informations nécessaires.',
  },
  {
    q: 'Quelle est votre zone d\'intervention en Normandie ?',
    a: 'Nous intervenons principalement à Honfleur et dans un rayon d\'environ 60 km : Deauville, Trouville-sur-Mer, Lisieux, Pont-Audemer, Le Havre, Caen et leurs environs. Pour des projets importants (protection céramique, flotte professionnelle), nous pouvons nous déplacer plus loin. N\'hésitez pas à nous contacter pour vérifier la faisabilité de votre situation.',
  },
  {
    q: 'Proposez-vous des formules pour les flottes professionnelles ?',
    a: 'Oui ! Nous avons des offres spécifiques pour les entreprises, agences de location, concessionnaires et gestionnaires de flottes. Nous proposons des contrats d\'entretien régulier avec tarifs préférentiels, planning dédié et facturation adaptée. Contactez-nous par email pour discuter de vos besoins spécifiques et recevoir une proposition sur-mesure.',
  },
]

function FAQItem({ q, a, open, onToggle }: {
  q: string; a: string; open: boolean; onToggle: () => void
}) {
  const panelId = `faq-panel-${q.slice(0, 20).replace(/\s/g, '-')}`
  const buttonId = `faq-btn-${q.slice(0, 20).replace(/\s/g, '-')}`

  return (
    <div className="border-b border-charcoal-100 last:border-0">
      <button
        id={buttonId}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className={cn(
          'w-full flex items-center justify-between gap-4 py-5 text-left',
          'font-medium text-charcoal-900 text-sm sm:text-base leading-snug',
          'hover:text-gold-600 transition-colors duration-200 cursor-pointer',
          'focus-visible:outline-none focus-visible:text-gold-600',
          open && 'text-gold-600',
        )}
      >
        <span>{q}</span>
        <ChevronDown
          className={cn(
            'w-5 h-5 flex-shrink-0 text-gold-500 transition-transform duration-300',
            open && 'rotate-180',
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm sm:text-base text-charcoal-600 leading-relaxed pr-8">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="faq"
      ref={ref}
      className="section-padding bg-white"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-4xl mx-auto container-px">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-label justify-center mb-4">
            <span className="w-6 h-px bg-gold-500" aria-hidden="true" />
            Questions fréquentes
            <span className="w-6 h-px bg-gold-500" aria-hidden="true" />
          </p>
          <h2 id="faq-heading" className="section-title text-charcoal-900 mb-4">
            Tout ce que vous devez savoir
          </h2>
          <p className="text-charcoal-600 text-lg max-w-xl mx-auto leading-relaxed">
            Vous avez d&apos;autres questions ? Appelez-nous au{' '}
            <a href="tel:+33762906580" className="text-gold-600 font-semibold hover:text-gold-500 cursor-pointer">
              07 62 90 65 80
            </a>
          </p>
        </motion.div>

        {/* FAQ list */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-charcoal-50 rounded-2xl border border-charcoal-100 px-6 sm:px-8 divide-y divide-charcoal-100"
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              q={faq.q}
              a={faq.a}
              open={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
