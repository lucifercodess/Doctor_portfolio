'use client'

import { motion } from 'framer-motion'
import { Leaf, Droplets, Sparkles } from 'lucide-react'
import { siteConfig } from '@/config/site'

export default function About() {
  const features = [
    {
      icon: Leaf,
      title: siteConfig.doctor.specialty1,
      description: 'Ancient wisdom for modern healing',
      color: 'text-green-400',
    },
    {
      icon: Droplets,
      title: siteConfig.doctor.specialty2,
      description: 'Gentle, effective, natural remedies',
      color: 'text-blue-400',
    },
    {
      icon: Sparkles,
      title: 'Holistic Approach',
      description: 'Treating mind, body, and spirit',
      color: 'text-gold-400',
    },
  ]

  return (
    <section id="about" className="py-32 px-4 relative w-full">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6">
            <span className="luxury-text">About</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {siteConfig.about.description}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="glass rounded-2xl p-8 text-center group"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="inline-block mb-4"
                >
                  <Icon className={`w-12 h-12 ${feature.color} mx-auto`} />
                </motion.div>
                <h3 className="text-2xl font-serif font-semibold mb-3 text-gold-400">
                  {feature.title}
                </h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

