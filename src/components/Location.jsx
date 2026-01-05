import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, Clock, Phone, Mail, Car, Train } from 'lucide-react'

export default function Location() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 bg-gris-clair">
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
              Notre Cabinet
            </h2>
            <p className="text-lg text-gris-moyen max-w-2xl mx-auto">
              Venez nous rencontrer au cœur de Lyon
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Info Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-lg space-y-6"
            >
              <h3 className="text-2xl font-bold text-gris-fonce mb-6">
                Coordonnées
              </h3>

              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-bleu-clair/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-bleu-clair" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gris-fonce mb-1">Adresse</h4>
                  <p className="text-gris-moyen">
                    45 Rue de la République<br />
                    69002 Lyon, France
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-vert-succes/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="text-vert-succes" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gris-fonce mb-1">Horaires</h4>
                  <p className="text-gris-moyen">
                    Lundi - Vendredi<br />
                    9h00 - 18h00
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-chaleur/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="text-orange-chaleur" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gris-fonce mb-1">Téléphone</h4>
                  <a href="tel:0478000000" className="text-bleu-clair hover:text-bleu-principal transition-colors">
                    04 78 XX XX XX
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-bleu-principal/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="text-bleu-principal" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gris-fonce mb-1">Email</h4>
                  <a href="mailto:contact@bertrand-associes.fr" className="text-bleu-clair hover:text-bleu-principal transition-colors">
                    contact@bertrand-associes.fr
                  </a>
                </div>
              </div>

              {/* Access */}
              <div className="pt-6 border-t border-gris-clair">
                <h4 className="font-semibold text-gris-fonce mb-4">Accès</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-gris-moyen">
                    <Car size={18} className="text-bleu-clair" />
                    <span className="text-sm">Parking public à 100m</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gris-moyen">
                    <Train size={18} className="text-bleu-clair" />
                    <span className="text-sm">Métro Bellecour (5 min à pied)</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg h-full min-h-[500px]"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.6269558596647!2d4.8320!3d45.7640!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4ea516ae88797%3A0x408ab2ae4bb21f0!2s45%20Rue%20de%20la%20R%C3%A9publique%2C%2069002%20Lyon!5e0!3m2!1sfr!2sfr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.3) contrast(1.2)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation BERTRAND & ASSOCIÉS"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
