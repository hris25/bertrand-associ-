import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ShoppingBag, HardHat, Briefcase, UtensilsCrossed, Wrench, Laptop, Heart, CheckCircle2 } from 'lucide-react'

const sectors = [
  { icon: ShoppingBag, name: 'Commerce' },
  { icon: HardHat, name: 'BTP' },
  { icon: Briefcase, name: 'Professions libérales' },
  { icon: UtensilsCrossed, name: 'Restauration' },
  { icon: Briefcase, name: 'Services' },
  { icon: Wrench, name: 'Artisanat' },
  { icon: Laptop, name: 'Tech / Digital' },
  { icon: Heart, name: 'Santé' },
]

export default function Sectors() {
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
              Secteurs d'activité
            </h2>
            <p className="text-lg text-gris-moyen max-w-2xl mx-auto">
              Nous comprenons les spécificités de votre métier
            </p>
          </div>

          {/* Sectors Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sectors.map((sector, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-bleu-clair group"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-vert-succes/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-vert-succes transition-colors">
                    <CheckCircle2 className="text-vert-succes group-hover:text-white transition-colors" size={24} />
                  </div>
                  <div className="flex items-center space-x-3">
                    <sector.icon className="text-gris-moyen group-hover:text-bleu-principal transition-colors" size={20} />
                    <span className="font-semibold text-gris-fonce group-hover:text-bleu-principal transition-colors">
                      {sector.name}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <p className="text-lg text-gris-moyen mb-6">
              Votre secteur n'est pas listé ? Contactez-nous pour en discuter.
            </p>
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-3 bg-bleu-clair text-white rounded-full font-semibold hover:bg-bleu-principal transition-colors shadow-lg"
            >
              Nous contacter
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
