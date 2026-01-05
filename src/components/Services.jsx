import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calculator, TrendingUp, Users, BarChart3, Rocket, FileText } from 'lucide-react'

const services = [
  {
    icon: Calculator,
    title: 'Comptabilité générale',
    description: 'Tenue complète de votre comptabilité avec rigueur et précision. Saisie, révision et clôture des comptes.',
  },
  {
    icon: TrendingUp,
    title: 'Conseil fiscal',
    description: 'Optimisation fiscale et déclarations. Nous vous accompagnons pour réduire votre charge fiscale légalement.',
  },
  {
    icon: Users,
    title: 'Gestion de paie',
    description: 'Bulletins de salaire et charges sociales. Gestion complète de vos obligations sociales et déclarations.',
  },
  {
    icon: BarChart3,
    title: 'Conseil en gestion',
    description: 'Tableaux de bord et pilotage. Prenez les bonnes décisions grâce à des indicateurs clairs et pertinents.',
  },
  {
    icon: Rocket,
    title: 'Création d\'entreprise',
    description: 'Accompagnement du projet à la création. Business plan, choix du statut juridique et démarches administratives.',
  },
  {
    icon: FileText,
    title: 'Expertise & Bilan',
    description: 'Bilan, liasse fiscale et assemblées. Établissement de vos comptes annuels et accompagnement juridique.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
}

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="py-24 bg-gris-clair">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold text-gris-fonce">
              Nos Services
            </h2>
            <p className="text-lg text-gris-moyen max-w-2xl mx-auto">
              Une gamme complète de services pour accompagner votre entreprise à chaque étape de son développement
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-transparent hover:border-bleu-clair"
              >
                <div className="flex flex-col space-y-4">
                  <div className="w-14 h-14 bg-bleu-clair/10 rounded-xl flex items-center justify-center group-hover:bg-bleu-clair group-hover:scale-110 transition-all duration-300">
                    <service.icon className="text-bleu-clair group-hover:text-white transition-colors" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gris-fonce group-hover:text-bleu-principal transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gris-moyen leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
