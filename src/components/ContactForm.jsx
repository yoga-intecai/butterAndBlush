import { useState } from 'react'
import { CheckCircle2, MessageCircle, Send } from 'lucide-react'
import { bakery, buildWhatsAppUrl, enquiryMessage } from '../config/bakery'

const initialValues = { name: '', phone: '', email: '', message: '' }

const fields = [
  { name: 'name', label: 'Your name', type: 'text', placeholder: 'e.g. Ananya Sharma', autoComplete: 'name' },
  { name: 'phone', label: 'Phone number', type: 'tel', placeholder: '98765 43210', autoComplete: 'tel' },
  { name: 'email', label: 'Email address', type: 'email', placeholder: 'you@example.com', autoComplete: 'email' },
]

function validate(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  const phoneDigits = values.phone.replace(/\D/g, '')
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.'
  } else if (phoneDigits.length < 10) {
    errors.phone = 'Enter a valid 10-digit phone number.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please tell us what you would like to order.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }

  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [isSent, setIsSent] = useState(false)

  const showError = (name) => (hasSubmitted || touched[name]) && errors[name]

  const handleChange = (event) => {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)
    if (hasSubmitted) setErrors(validate(nextValues))
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
    setErrors(validate(values))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setHasSubmitted(true)
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    window.open(buildWhatsAppUrl(enquiryMessage(values)), '_blank', 'noopener,noreferrer')
    setIsSent(true)
  }

  const resetForm = () => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setHasSubmitted(false)
    setIsSent(false)
  }

  if (isSent) {
    return (
      <div className="surface flex min-h-[26rem] flex-col items-center justify-center p-8 text-center" role="status">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blush text-chocolate">
          <CheckCircle2 size={32} aria-hidden="true" />
        </span>
        <h3 className="mt-6 font-display text-2xl text-cocoa">Your enquiry is ready!</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-taupe">
          We opened WhatsApp with your details. Please press send there and we will get back to you shortly.
        </p>
        <a
          href={buildWhatsAppUrl(enquiryMessage(values))}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-7"
        >
          <MessageCircle size={17} aria-hidden="true" />
          Open WhatsApp again
        </a>
        <button type="button" onClick={resetForm} className="mt-4 text-sm font-semibold text-chocolate underline underline-offset-4">
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="surface p-6 sm:p-8" aria-label="Bakery enquiry form">
      <h3 className="font-display text-2xl text-cocoa">Send us a little note</h3>
      <p className="mt-2 text-sm text-taupe">Tell us what you have in mind and we will take it from there.</p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={field.name === 'email' ? 'sm:col-span-2' : ''}>
            <label htmlFor={`contact-${field.name}`} className="mb-2 block text-xs font-bold text-cocoa">
              {field.label}
            </label>
            <input
              id={`contact-${field.name}`}
              name={field.name}
              type={field.type}
              value={values[field.name]}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
              aria-invalid={Boolean(showError(field.name))}
              aria-describedby={showError(field.name) ? `contact-${field.name}-error` : undefined}
              className={`field ${showError(field.name) ? 'border-rose bg-blush/30 focus:border-chocolate' : ''}`}
            />
            {showError(field.name) ? (
              <p id={`contact-${field.name}-error`} className="mt-1.5 text-xs font-semibold text-chocolate">
                {errors[field.name]}
              </p>
            ) : null}
          </div>
        ))}

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="mb-2 block text-xs font-bold text-cocoa">
            Your message
          </label>
          <textarea
            id="contact-message"
            name="message"
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Tell us about the cake, flavour, date and quantity…"
            rows="4"
            aria-invalid={Boolean(showError('message'))}
            aria-describedby={showError('message') ? 'contact-message-error' : undefined}
            className={`field resize-y ${showError('message') ? 'border-rose bg-blush/30 focus:border-chocolate' : ''}`}
          />
          {showError('message') ? (
            <p id="contact-message-error" className="mt-1.5 text-xs font-semibold text-chocolate">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <button type="submit" className="btn-primary mt-7 w-full">
        <Send size={17} aria-hidden="true" />
        Send enquiry on WhatsApp
      </button>
      <p className="mt-4 text-center text-xs leading-relaxed text-taupe">
        This form opens WhatsApp with your message prefilled. We usually reply within a few hours.
      </p>
      <p className="sr-only">Orders can also be placed by calling {bakery.phoneDisplay}.</p>
    </form>
  )
}
