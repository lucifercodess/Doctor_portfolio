'use client'

import { motion } from 'framer-motion'
import { Heart, Flower2, Droplet, Scissors, Sparkles, Pill } from 'lucide-react'
import { siteConfig } from '@/config/site'

const conditions = [
  {
    name: 'Infertility',
    icon: Heart,
    description: 'Natural solutions for fertility challenges',
    color: 'from-pink-500 to-rose-600',
  },
  {
    name: 'PCOD/PCOS',
    icon: Flower2,
    description: 'Holistic management of polycystic conditions',
    color: 'from-purple-500 to-pink-600',
  },
  {
    name: 'Leukorrhea',
    icon: Droplet,
    description: 'Effective treatment for vaginal discharge',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    name: 'Hair Problems',
    icon: Scissors,
    description: 'Restore healthy, strong hair naturally',
    color: 'from-amber-500 to-orange-600',
  },
  {
    name: 'Skin Problems',
    icon: Sparkles,
    description: 'Clear, radiant skin through natural healing',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    name: 'Piles',
    icon: Pill,
    description: 'Comfortable, natural treatment options',
    color: 'from-red-500 to-orange-600',
  },
]

export default function Conditions() {
  return (
    <section id="conditions" className="py-32 px-4 relative w-full">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6">
            <span className="luxury-text">{siteConfig.conditions.sectionTitle}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {siteConfig.conditions.sectionDescription}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {conditions.map((condition, index) => {
            const Icon = condition.icon
            return (
              <motion.div
                key={condition.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="group relative"
              >
                <div className="glass rounded-2xl p-8 h-full relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${condition.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10"
                  >
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${condition.color} flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-serif font-semibold mb-3 text-center text-gold-400">
                      {condition.name}
                    </h3>
                    <p className="text-gray-400 text-center">{condition.description}</p>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
            <p className="text-xl text-gray-300 mb-2">
              <span className="text-gold-400 font-semibold">And all gynecological problems</span>
            </p>
            <p className="text-gray-400">
              Comprehensive women&apos;s health care through natural medicine
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

