import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Ear, Lightbulb, HeartHandshake } from 'lucide-react'

const steps = [
  {
    icon: Ear,
    number: '01',
    title: 'Écoute & Analyse',
    description: 'Nous analysons vos besoins et enjeux pour comprendre les spécificités de votre activité et vos objectifs.',
  },
  {
    icon: Lightbulb,
    number: '02',
    title: 'Solutions personnalisées',
    description: 'Nous proposons des recommandations adaptées à votre situation et élaborons une stratégie sur mesure.',
  },
  {
    icon: HeartHandshake,
    number: '03',
    title: 'Accompagnement continu',
    description: 'Nous restons à vos côtés au quotidien pour vous conseiller et vous accompagner dans votre développement.',
  },
]

export default function Approach() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 bg-white">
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
              Notre Approche
            </h2>
            <p className="text-lg text-gris-moyen max-w-2xl mx-auto">
              Une méthodologie éprouvée pour garantir votre réussite
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Connection Line - Desktop */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-bleu-clair via-bleu-principal to-bleu-clair transform -translate-y-1/2" />

            {/* Steps */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative"
                >
                  {/* Connection Line - Mobile */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden absolute left-1/2 top-32 bottom-0 w-1 bg-gradient-to-b from-bleu-clair to-bleu-principal transform -translate-x-1/2 -mb-12" />
                  )}

                  <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-gris-clair hover:border-bleu-clair group">
                    {/* Number Badge */}
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-bleu-principal text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg group-hover:scale-110 transition-transform z-10">
                      {step.number}
                    </div>

                    <div className="flex flex-col items-center text-center space-y-4 pt-6">
                      <div className="w-20 h-20 bg-bleu-clair/10 rounded-2xl flex items-center justify-center group-hover:bg-bleu-clair group-hover:scale-110 transition-all duration-300">
                        <step.icon className="text-bleu-clair group-hover:text-white transition-colors" size={36} />
                      </div>
                      <h3 className="text-2xl font-bold text-gris-fonce group-hover:text-bleu-principal transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-gris-moyen leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
