'use client'

import { useState, useEffect } from 'react'
import { Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function StickyPhoneButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="tel:+33762906580"
      aria-label="Appeler CleanX Detailing au 07 62 90 65 80"
      className={cn(
        'fixed bottom-6 right-6 z-50 lg:hidden',
        'flex items-center gap-2.5 bg-gold-500 text-charcoal-950',
        'rounded-full shadow-gold-lg font-semibold text-sm',
        'transition-all duration-300 cursor-pointer',
        'animate-pulse-gold',
        visible ? 'opacity-100 translate-y-0 px-4 py-3.5' : 'opacity-0 translate-y-4 pointer-events-none px-4 py-3.5',
      )}
    >
      <Phone className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
      <span>07 62 90 65 80</span>
    </a>
  )
}
