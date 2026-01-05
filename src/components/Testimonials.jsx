import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    quote: 'Cabinet réactif et à l\'écoute. Un vrai partenaire pour notre croissance. L\'équipe est toujours disponible et de bon conseil.',
    author: 'Sophie Mercier',
    role: 'Directrice',
    company: 'BTP Solutions',
  },
  {
    quote: 'Conseils précieux pour optimiser notre fiscalité. Je recommande vivement. Grâce à leur expertise, nous avons économisé significativement.',
    author: 'Marc Lefebvre',
    role: 'Gérant',
    company: 'Restaurant Le Comptoir',
  },
  {
    quote: 'Équipe professionnelle et disponible. Enfin un expert-comptable qui explique clairement ! La relation de confiance est au rendez-vous.',
    author: 'Julie Rousseau',
    role: 'Fondatrice',
    company: 'Digital Start',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-24 bg-gradient-to-br from-bleu-principal to-bleu-clair relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <Quote size={400} className="absolute top-10 -left-20 text-white" />
        <Quote size={400} className="absolute bottom-10 -right-20 text-white rotate-180" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold text-white">
              Témoignages Clients
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Ce que nos clients disent de nous
            </p>
          </div>

          {/* Testimonials Carousel */}
          <div className="relative max-w-4xl mx-auto">
            <div className="relative min-h-[300px] flex items-center justify-center">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{
                    opacity: activeIndex === index ? 1 : 0,
                    scale: activeIndex === index ? 1 : 0.9,
                    display: activeIndex === index ? 'block' : 'none',
                  }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
                    {/* Stars */}
                    <div className="flex justify-center space-x-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={20} className="text-orange-chaleur fill-orange-chaleur" />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-xl md:text-2xl text-gris-fonce text-center leading-relaxed mb-8 font-medium">
                      "{testimonial.quote}"
                    </blockquote>

                    {/* Author */}
                    <div className="text-center">
                      <p className="font-bold text-bleu-principal text-lg">
                        {testimonial.author}
                      </p>
                      <p className="text-gris-moyen">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Indicators */}
            <div className="flex justify-center space-x-3 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? 'bg-white w-8'
                      : 'bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Témoignage ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
