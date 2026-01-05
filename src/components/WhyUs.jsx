import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Award, Users, Clock, Shield } from 'lucide-react'

const stats = [
  {
    icon: Award,
    number: 40,
    suffix: '+',
    label: 'ans d\'expérience',
    color: 'text-bleu-clair',
  },
  {
    icon: Users,
    number: 500,
    suffix: '+',
    label: 'clients accompagnés',
    color: 'text-vert-succes',
  },
  {
    icon: Clock,
    number: 24,
    suffix: 'h',
    label: 'Réponse sous 24h garantie',
    color: 'text-orange-chaleur',
  },
  {
    icon: Shield,
    number: 12,
    suffix: '',
    label: 'experts à votre service',
    color: 'text-bleu-principal',
  },
]

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const [count, setCount] = useState(0)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (isInView) {
      let startTime = null
      const duration = 2000
      
      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / duration, 1)
        
        const easeOut = 1 - Math.pow(1 - progress, 3)
        setCount(Math.round(easeOut * value))
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      
      requestAnimationFrame(animate)
    }
  }, [isInView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  )
}

export default function WhyUs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="apropos" className="py-24 bg-gradient-to-br from-bleu-principal/5 via-white to-bleu-clair/5 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231E40AF' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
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
            <h2 className="text-4xl sm:text-5xl font-bold text-gris-fonce">
              Pourquoi nous choisir
            </h2>
            <p className="text-lg text-gris-moyen max-w-2xl mx-auto">
              Des chiffres qui témoignent de notre engagement et de notre expertise
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="flex flex-col items-center space-y-4">
                  <div className={`w-16 h-16 ${stat.color} bg-opacity-10 rounded-2xl flex items-center justify-center`}>
                    <stat.icon className={stat.color} size={32} />
                  </div>
                  <div className={`text-5xl font-bold ${stat.color}`}>
                    <Counter value={stat.number} suffix={stat.suffix} />
                  </div>
                  <p className="text-gris-moyen font-medium">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
