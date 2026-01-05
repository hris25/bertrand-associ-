import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Send, MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const subjects = [
    'Demande d\'information',
    'Prise de rendez-vous',
    'Comptabilité',
    'Fiscalité',
    'Paie',
    'Création d\'entreprise',
    'Autre',
  ]

  const validateField = (name, value) => {
    switch (name) {
      case 'email':
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      case 'phone':
        return /^[0-9\s+()-]{10,}$/.test(value)
      default:
        return value.trim().length > 0
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newErrors = {}
    Object.keys(formData).forEach((key) => {
      if (!validateField(key, formData[key])) {
        newErrors[key] = true
      }
    })

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      })
    }, 3000)
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold text-gris-fonce">
              Contactez-nous
            </h2>
            <p className="text-lg text-gris-moyen max-w-2xl mx-auto">
              Parlons de votre projet. Notre équipe vous répond sous 24h.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <form onSubmit={handleSubmit} className="bg-gris-clair rounded-2xl p-8 space-y-6">
                {/* Name Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="block text-sm font-semibold text-gris-fonce">
                      Prénom *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-bleu-clair ${
                        errors.firstName
                          ? 'border-red-500'
                          : formData.firstName && validateField('firstName', formData.firstName)
                          ? 'border-vert-succes'
                          : 'border-transparent'
                      }`}
                      placeholder="Jean"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="block text-sm font-semibold text-gris-fonce">
                      Nom *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-bleu-clair ${
                        errors.lastName
                          ? 'border-red-500'
                          : formData.lastName && validateField('lastName', formData.lastName)
                          ? 'border-vert-succes'
                          : 'border-transparent'
                      }`}
                      placeholder="Dupont"
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-semibold text-gris-fonce">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-bleu-clair ${
                        errors.email
                          ? 'border-red-500'
                          : formData.email && validateField('email', formData.email)
                          ? 'border-vert-succes'
                          : 'border-transparent'
                      }`}
                      placeholder="jean.dupont@email.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-sm font-semibold text-gris-fonce">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-bleu-clair ${
                        errors.phone
                          ? 'border-red-500'
                          : formData.phone && validateField('phone', formData.phone)
                          ? 'border-vert-succes'
                          : 'border-transparent'
                      }`}
                      placeholder="06 12 34 56 78"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="block text-sm font-semibold text-gris-fonce">
                    Type de demande *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-bleu-clair ${
                      errors.subject
                        ? 'border-red-500'
                        : formData.subject
                        ? 'border-vert-succes'
                        : 'border-transparent'
                    }`}
                  >
                    <option value="">Sélectionnez un sujet</option>
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-sm font-semibold text-gris-fonce">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-bleu-clair resize-none ${
                      errors.message
                        ? 'border-red-500'
                        : formData.message && validateField('message', formData.message)
                        ? 'border-vert-succes'
                        : 'border-transparent'
                    }`}
                    placeholder="Décrivez votre besoin..."
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitted}
                  className={`w-full py-4 rounded-xl font-semibold text-white transition-all shadow-lg flex items-center justify-center space-x-2 ${
                    isSubmitted
                      ? 'bg-vert-succes'
                      : 'bg-bleu-clair hover:bg-bleu-principal'
                  }`}
                >
                  {isSubmitted ? (
                    <>
                      <CheckCircle2 size={20} />
                      <span>Message envoyé !</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Envoyer le message</span>
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>

            {/* Sidebar Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-6"
            >
              {/* Contact Info Card */}
              <div className="bg-bleu-principal rounded-2xl p-6 text-white space-y-6">
                <h3 className="text-xl font-bold">Informations de contact</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin size={20} className="flex-shrink-0 mt-1" />
                    <div className="text-sm">
                      <p className="font-semibold mb-1">Adresse</p>
                      <p className="text-white/80">45 Rue de la République<br />69002 Lyon</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Phone size={20} className="flex-shrink-0 mt-1" />
                    <div className="text-sm">
                      <p className="font-semibold mb-1">Téléphone</p>
                      <a href="tel:0478000000" className="text-white/80 hover:text-white transition-colors">
                        04 78 XX XX XX
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Mail size={20} className="flex-shrink-0 mt-1" />
                    <div className="text-sm">
                      <p className="font-semibold mb-1">Email</p>
                      <a href="mailto:contact@bertrand-associes.fr" className="text-white/80 hover:text-white transition-colors break-all">
                        contact@bertrand-associes.fr
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Clock size={20} className="flex-shrink-0 mt-1" />
                    <div className="text-sm">
                      <p className="font-semibold mb-1">Horaires</p>
                      <p className="text-white/80">Lundi - Vendredi<br />9h00 - 18h00</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="bg-gris-clair rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-bold text-gris-fonce">Nos engagements</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle2 size={18} className="text-vert-succes flex-shrink-0" />
                    <span className="text-sm text-gris-moyen">Réponse sous 24h garantie</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle2 size={18} className="text-vert-succes flex-shrink-0" />
                    <span className="text-sm text-gris-moyen">Données sécurisées et confidentielles</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle2 size={18} className="text-vert-succes flex-shrink-0" />
                    <span className="text-sm text-gris-moyen">Membre de l'Ordre des Experts-Comptables</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
