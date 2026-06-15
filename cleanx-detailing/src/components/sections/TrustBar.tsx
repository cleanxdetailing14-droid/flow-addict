'use client'

import { useEffect, useRef, useState } from 'react'
import { Car, Users, ThumbsUp, Clock } from 'lucide-react'

const stats = [
  { icon: Car,      value: 200,  suffix: '+', label: 'Véhicules traités' },
  { icon: Users,    value: 100,  suffix: '%', label: 'Clients satisfaits' },
  { icon: ThumbsUp, value: 47,   suffix: '',  label: 'Avis 5 étoiles' },
  { icon: Clock,    value: 5,    suffix: ' ans', label: "D'expérience" },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const duration = 1800

          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.round(eased * target))
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.4 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export default function TrustBar() {
  return (
    <section
      id="avantages"
      className="bg-charcoal-900 border-y border-white/[0.06]"
      aria-label="Chiffres clés CleanX Detailing"
    >
      <div className="max-w-7xl mx-auto container-px py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/[0.06]">
          {stats.map(({ icon: Icon, value, suffix, label }) => (
            <div
              key={label}
              className="flex flex-col sm:flex-row items-center gap-3 lg:justify-center lg:px-8"
            >
              <div className="w-11 h-11 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-gold-400" aria-hidden="true" />
              </div>
              <div className="text-center sm:text-left">
                <div className="font-serif text-2xl sm:text-3xl font-bold text-white leading-none">
                  <Counter target={value} suffix={suffix} />
                </div>
                <div className="text-charcoal-400 text-xs mt-0.5 font-medium">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
