'use client'

import { useRef, useState, useCallback, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { MoveHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SliderProps {
  beforeLabel?: string
  afterLabel?: string
  beforeColor: string
  afterColor: string
  beforeText: string
  afterText: string
}

function BeforeAfterSlider({
  beforeLabel = 'Avant',
  afterLabel = 'Après',
  beforeColor,
  afterColor,
  beforeText,
  afterText,
}: SliderProps) {
  const [pos, setPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const clamp = (v: number) => Math.min(Math.max(v, 4), 96)

  const updatePos = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    setPos(clamp(((clientX - rect.left) / rect.width) * 100))
  }, [])

  const onMouseDown = (e: React.MouseEvent) => { dragging.current = true; updatePos(e.clientX) }
  const onTouchStart = (e: React.TouchEvent) => { dragging.current = true; updatePos(e.touches[0].clientX) }

  useEffect(() => {
    const onMove = (e: MouseEvent) => { if (dragging.current) updatePos(e.clientX) }
    const onTouch = (e: TouchEvent) => { if (dragging.current) updatePos(e.touches[0].clientX) }
    const onUp = () => { dragging.current = false }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('touchmove', onTouch, { passive: true })
    window.addEventListener('mouseup', onUp)
    window.addEventListener('touchend', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('touchend', onUp)
    }
  }, [updatePos])

  return (
    <div
      ref={containerRef}
      className="relative h-60 sm:h-72 rounded-2xl overflow-hidden cursor-col-resize select-none touch-none border border-white/[0.08]"
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      role="slider"
      aria-label="Comparaison avant/après"
      aria-valuenow={Math.round(pos)}
      aria-valuemin={4}
      aria-valuemax={96}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPos((p) => clamp(p - 5))
        if (e.key === 'ArrowRight') setPos((p) => clamp(p + 5))
      }}
    >
      {/* Before panel */}
      <div
        className={cn('absolute inset-0 flex items-center justify-center', beforeColor)}
        aria-hidden="true"
      >
        <p className="text-white/40 text-sm font-medium text-center px-4">{beforeText}</p>
      </div>

      {/* After panel (clipped) */}
      <div
        className={cn('absolute inset-0 flex items-center justify-center', afterColor)}
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        aria-hidden="true"
      >
        <p className="text-white/60 text-sm font-medium text-center px-4">{afterText}</p>
      </div>

      {/* Labels */}
      <span className="absolute bottom-3 left-3 bg-black/60 text-white text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
        {beforeLabel}
      </span>
      <span className="absolute bottom-3 right-3 bg-gold-500 text-charcoal-950 text-xs font-semibold px-2.5 py-1 rounded-full">
        {afterLabel}
      </span>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-gold-400 pointer-events-none"
        style={{ left: `${pos}%` }}
        aria-hidden="true"
      />

      {/* Handle */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gold-400 shadow-gold-lg flex items-center justify-center pointer-events-none"
        style={{ left: `${pos}%` }}
        aria-hidden="true"
      >
        <MoveHorizontal className="w-5 h-5 text-charcoal-950" />
      </div>
    </div>
  )
}

const examples = [
  {
    title: 'Intérieur — Remise à neuf',
    beforeColor: 'bg-charcoal-700',
    afterColor: 'bg-charcoal-600',
    beforeText: '✕ Sièges tachés · Plastiques ternes · Mauvaises odeurs',
    afterText: '✓ Sièges éclatants · Plastiques ravivés · Air frais',
  },
  {
    title: 'Carrosserie — Polissage',
    beforeColor: 'bg-charcoal-800',
    afterColor: 'bg-charcoal-600',
    beforeText: '✕ Swirls · Micro-rayures · Peinture terne',
    afterText: '✓ Peinture miroir · Reflets parfaits · Comme neuf',
  },
  {
    title: 'Jantes — Décontamination',
    beforeColor: 'bg-charcoal-900',
    afterColor: 'bg-charcoal-700',
    beforeText: '✕ Dépôts de freins · Jantes encrassées · Oxydation',
    afterText: '✓ Jantes chromées · Protégées · Brillantes',
  },
]

export default function BeforeAfterSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="galerie"
      ref={ref}
      className="section-padding bg-charcoal-950"
      aria-labelledby="gallery-heading"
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
            Nos réalisations
            <span className="w-6 h-px bg-gold-500" aria-hidden="true" />
          </p>
          <h2 id="gallery-heading" className="section-title text-white mb-4">
            Avant / Après — Voyez la différence
          </h2>
          <p className="text-charcoal-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Faites glisser le curseur pour découvrir la transformation de vos véhicules. Les résultats parlent d&apos;eux-mêmes.
          </p>
        </motion.div>

        {/* Sliders */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {examples.map(({ title, beforeColor, afterColor, beforeText, afterText }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <p className="text-white font-semibold text-sm mb-3">{title}</p>
              <BeforeAfterSlider
                beforeColor={beforeColor}
                afterColor={afterColor}
                beforeText={beforeText}
                afterText={afterText}
              />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center text-charcoal-500 text-sm mt-8"
        >
          Les photos de vos propres réalisations seront publiées ici après accord du client.
        </motion.p>
      </div>
    </section>
  )
}
