'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Marie L.',
    vehicle: 'Porsche Cayenne',
    rating: 5,
    date: 'Mars 2024',
    text: 'Absolument incroyable ! Ma Porsche Cayenne brille comme au premier jour. Le travail est d\'une précision remarquable, chaque recoin a été soigné. Je recommande CleanX Detailing à tous les propriétaires de voitures premium.',
    initials: 'ML',
  },
  {
    name: 'Thomas B.',
    vehicle: 'BMW Série 5',
    rating: 5,
    date: 'Février 2024',
    text: 'Intervention rapide et résultat parfait. La protection céramique appliquée sur ma BMW est d\'une qualité professionnelle. L\'eau perle magnifiquement et la peinture semble neuve. Service à domicile très pratique.',
    initials: 'TB',
  },
  {
    name: 'Sophie M.',
    vehicle: 'Range Rover Evoque',
    rating: 5,
    date: 'Janvier 2024',
    text: 'Mon SUV semblait perdu, entre les enfants et les trajets quotidiens. Après la formule complète, il est méconnaissable. L\'intérieur sent le neuf, l\'extérieur brille. Un vrai coup de magie ! Merci CleanX.',
    initials: 'SM',
  },
  {
    name: 'Pierre D.',
    vehicle: 'Mercedes Classe C',
    rating: 5,
    date: 'Décembre 2023',
    text: 'Excellent travail sur la rénovation esthétique de ma Classe C. Les swirls ont complètement disparu. La peinture a retrouvé toute sa profondeur. Le rapport qualité/prix est excellent pour un service aussi haut de gamme.',
    initials: 'PD',
  },
  {
    name: 'Isabelle R.',
    vehicle: 'Audi Q7',
    rating: 5,
    date: 'Novembre 2023',
    text: 'Très professionnelle, l\'équipe arrive à l\'heure avec tout le matériel nécessaire. Produits haut de gamme, techniques irréprochables. Mon Audi Q7 est ressorti comme neuf du stationnement. Je suis cliente régulière désormais !',
    initials: 'IR',
  },
  {
    name: 'François C.',
    vehicle: 'Maserati Ghibli',
    rating: 5,
    date: 'Octobre 2023',
    text: 'La meilleure prestation de detailing que j\'aie jamais eu. Ma Maserati a retrouvé son lustre d\'origine. Le soin apporté aux jantes, aux vitres, aux joints — tout est parfait. Un vrai artisan du détail. Bravo !',
    initials: 'FC',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Note : ${rating}/5`} role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'fill-gold-500 text-gold-500' : 'text-charcoal-300'}`}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="avis"
      ref={ref}
      className="section-padding bg-charcoal-50"
      aria-labelledby="testimonials-heading"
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
            Avis clients
            <span className="w-6 h-px bg-gold-500" aria-hidden="true" />
          </p>
          <h2 id="testimonials-heading" className="section-title text-charcoal-900 mb-4">
            Ils nous ont fait confiance
          </h2>
          <p className="text-charcoal-600 text-lg max-w-2xl mx-auto leading-relaxed mb-6">
            Plus de 47 clients satisfaits en Normandie. Voici ce qu&apos;ils disent de CleanX Detailing.
          </p>
          {/* Aggregate rating */}
          <div className="inline-flex items-center gap-3 bg-white rounded-2xl border border-charcoal-100 px-5 py-3 shadow-card">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold-500 text-gold-500" aria-hidden="true" />
              ))}
            </div>
            <div className="text-left">
              <p className="font-bold text-charcoal-900 text-sm leading-none">5,0 / 5</p>
              <p className="text-charcoal-500 text-xs">47 avis vérifiés</p>
            </div>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map(({ name, vehicle, rating, date, text, initials }, i) => (
            <motion.article
              key={name}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="card-base p-6 relative"
              aria-label={`Avis de ${name} — ${vehicle}`}
            >
              {/* Quote icon */}
              <Quote
                className="absolute top-5 right-5 w-6 h-6 text-gold-500/20"
                aria-hidden="true"
              />

              <div className="flex items-center gap-3 mb-4">
                {/* Avatar */}
                <div
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center flex-shrink-0"
                  aria-hidden="true"
                >
                  <span className="text-charcoal-950 font-bold text-xs">{initials}</span>
                </div>
                <div>
                  <p className="font-semibold text-charcoal-900 text-sm">{name}</p>
                  <p className="text-charcoal-500 text-xs">{vehicle}</p>
                </div>
              </div>

              <StarRating rating={rating} />

              <blockquote className="mt-3 text-charcoal-700 text-sm leading-relaxed">
                &ldquo;{text}&rdquo;
              </blockquote>

              <p className="mt-4 text-charcoal-400 text-xs">{date}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
