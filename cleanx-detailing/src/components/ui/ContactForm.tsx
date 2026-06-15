'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const schema = z.object({
  name:    z.string().min(2, 'Veuillez entrer votre prénom et nom (2 caractères minimum)'),
  phone:   z.string().regex(/^(\+33|0)[0-9]{9}$/, 'Numéro de téléphone invalide (ex: 06 12 34 56 78)'),
  email:   z.string().email('Adresse email invalide'),
  vehicle: z.string().min(1, 'Veuillez indiquer votre type de véhicule'),
  service: z.string().min(1, 'Veuillez sélectionner un service'),
  message: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

const serviceOptions = [
  'Nettoyage Intérieur',
  'Nettoyage Extérieur',
  'Formule Complète',
  'Protection Céramique',
  'Rénovation Esthétique',
  'Autre / Je ne sais pas encore',
]

interface FieldProps {
  label: string
  id: string
  error?: string
  required?: boolean
  children: React.ReactNode
}

function Field({ label, id, error, required, children }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-charcoal-700 mb-1.5"
      >
        {label}
        {required && <span className="text-gold-600 ml-0.5" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
          <AlertCircle className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

const inputClass = cn(
  'w-full px-4 py-3 rounded-xl border text-charcoal-900 text-sm',
  'bg-white border-charcoal-200',
  'placeholder:text-charcoal-400',
  'focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20',
  'transition-all duration-200',
)

export default function ContactForm({ dark = false }: { dark?: boolean }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormValues) => {
    setStatus('loading')
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200))
      console.log('Form data:', data)
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
          <CheckCircle className="w-8 h-8 text-green-500" aria-hidden="true" />
        </div>
        <div>
          <h3 className={cn('font-serif text-xl font-bold mb-2', dark ? 'text-white' : 'text-charcoal-900')}>
            Message envoyé !
          </h3>
          <p className={cn('text-sm', dark ? 'text-charcoal-400' : 'text-charcoal-600')}>
            Merci ! Nous vous recontactons sous 24h ouvrées. En cas d&apos;urgence, appelez-nous directement au{' '}
            <a href="tel:+33762906580" className="text-gold-500 font-semibold hover:underline cursor-pointer">
              07 62 90 65 80
            </a>
          </p>
        </div>
        <button
          onClick={() => setStatus('idle')}
          className="text-sm text-gold-500 hover:text-gold-400 font-medium cursor-pointer transition-colors duration-200 mt-2"
        >
          Envoyer une autre demande
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Formulaire de demande de devis"
      className="space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Nom complet" id="name" error={errors.name?.message} required>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Jean Dupont"
            className={cn(inputClass, errors.name && 'border-red-500 focus:border-red-500 focus:ring-red-500/20')}
            aria-describedby={errors.name ? 'name-error' : undefined}
            {...register('name')}
          />
        </Field>

        <Field label="Téléphone" id="phone" error={errors.phone?.message} required>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="06 12 34 56 78"
            className={cn(inputClass, errors.phone && 'border-red-500 focus:border-red-500 focus:ring-red-500/20')}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            {...register('phone')}
          />
        </Field>
      </div>

      <Field label="Email" id="email" error={errors.email?.message} required>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="jean@exemple.fr"
          className={cn(inputClass, errors.email && 'border-red-500 focus:border-red-500 focus:ring-red-500/20')}
          aria-describedby={errors.email ? 'email-error' : undefined}
          {...register('email')}
        />
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Type de véhicule" id="vehicle" error={errors.vehicle?.message} required>
          <input
            id="vehicle"
            type="text"
            placeholder="BMW Série 5, Range Rover..."
            className={cn(inputClass, errors.vehicle && 'border-red-500 focus:border-red-500 focus:ring-red-500/20')}
            aria-describedby={errors.vehicle ? 'vehicle-error' : undefined}
            {...register('vehicle')}
          />
        </Field>

        <Field label="Service souhaité" id="service" error={errors.service?.message} required>
          <select
            id="service"
            className={cn(inputClass, 'cursor-pointer', errors.service && 'border-red-500 focus:border-red-500 focus:ring-red-500/20')}
            aria-describedby={errors.service ? 'service-error' : undefined}
            defaultValue=""
            {...register('service')}
          >
            <option value="" disabled>Choisir un service</option>
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message (optionnel)" id="message">
        <textarea
          id="message"
          rows={3}
          placeholder="Décrivez votre véhicule ou vos besoins spécifiques..."
          className={cn(inputClass, 'resize-none')}
          {...register('message')}
        />
      </Field>

      <p className="text-xs text-charcoal-500">
        <span className="text-gold-600">*</span> Champs obligatoires. Vos données sont utilisées uniquement pour vous recontacter.
      </p>

      {status === 'error' && (
        <p role="alert" className="text-sm text-red-600 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          Une erreur est survenue. Veuillez réessayer ou nous appeler au 07 62 90 65 80.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
        aria-label="Envoyer la demande de devis"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Envoi en cours...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            Envoyer ma demande
          </>
        )}
      </button>
    </form>
  )
}
