import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react'

const services = [
  'Nettoyage Intérieur',
  'Nettoyage Extérieur',
  'Formule Complète',
  'Protection Céramique',
  'Rénovation Esthétique',
]

const legal = [
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'Politique de confidentialité', href: '/confidentialite' },
  { label: 'CGV', href: '/cgv' },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 border-t border-white/[0.06]" role="contentinfo">
      <div className="max-w-7xl mx-auto container-px pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gold-500 flex items-center justify-center">
                <span className="text-charcoal-950 font-bold text-xs tracking-wider">CX</span>
              </div>
              <div>
                <span className="text-white font-serif font-bold text-lg leading-none block">CleanX</span>
                <span className="text-gold-500 text-[10px] tracking-[0.25em] uppercase font-medium">Detailing</span>
              </div>
            </div>
            <p className="text-charcoal-400 text-sm leading-relaxed mb-5">
              Service de detailing automobile haut de gamme à Honfleur et en Normandie. Passion, précision et excellence à domicile.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/cleanxdetailing14"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suivre CleanX Detailing sur Instagram"
                className="w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-gold-500/20 border border-white/10 hover:border-gold-500/40 flex items-center justify-center text-charcoal-400 hover:text-gold-400 transition-all duration-200 cursor-pointer"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/cleanxdetailing14"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suivre CleanX Detailing sur Facebook"
                className="w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-gold-500/20 border border-white/10 hover:border-gold-500/40 flex items-center justify-center text-charcoal-400 hover:text-gold-400 transition-all duration-200 cursor-pointer"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Services</h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-charcoal-400 hover:text-gold-400 text-sm transition-colors duration-200 cursor-pointer flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500/60 flex-shrink-0" aria-hidden="true" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+33762906580"
                  className="flex items-center gap-2.5 text-charcoal-400 hover:text-gold-400 text-sm transition-colors duration-200 cursor-pointer"
                  aria-label="Appeler le 07 62 90 65 80"
                >
                  <Phone className="w-4 h-4 text-gold-500 flex-shrink-0" aria-hidden="true" />
                  07 62 90 65 80
                </a>
              </li>
              <li>
                <a
                  href="mailto:cleanxdetailing14@gmail.com"
                  className="flex items-center gap-2.5 text-charcoal-400 hover:text-gold-400 text-sm transition-colors duration-200 cursor-pointer"
                  aria-label="Envoyer un email à CleanX Detailing"
                >
                  <Mail className="w-4 h-4 text-gold-500 flex-shrink-0" aria-hidden="true" />
                  cleanxdetailing14@gmail.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2.5 text-charcoal-400 text-sm">
                  <MapPin className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Honfleur &amp; Normandie<br />Déplacement à domicile</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours & Legal */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Horaires</h3>
            <ul className="space-y-2 mb-6">
              {[
                ['Lun — Sam', '08h00 — 19h00'],
                ['Dimanche', 'Sur rendez-vous'],
              ].map(([day, hours]) => (
                <li key={day} className="flex justify-between text-sm">
                  <span className="text-charcoal-400">{day}</span>
                  <span className="text-white/80">{hours}</span>
                </li>
              ))}
            </ul>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-3">Légal</h3>
            <ul className="space-y-2">
              {legal.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-charcoal-400 hover:text-gold-400 text-sm transition-colors duration-200 cursor-pointer"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-charcoal-500 text-xs">
            © {new Date().getFullYear()} CleanX Detailing. Tous droits réservés.
          </p>
          <p className="text-charcoal-600 text-xs">
            Detailing automobile premium — Honfleur, Normandie
          </p>
        </div>
      </div>
    </footer>
  )
}
