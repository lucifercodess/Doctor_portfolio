'use client'

import { motion } from 'framer-motion'
import { Sparkles, Heart, Award } from 'lucide-react'
import { siteConfig } from '@/config/site'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      <div className="max-w-7xl mx-auto text-center z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }}
            className="inline-block mb-8"
          >
            <Sparkles className="w-16 h-16 text-gold-500 mx-auto" />
          </motion.div>
          
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif font-bold mb-6 px-2">
            <span className="luxury-text glow-text">{siteConfig.doctor.name}</span>
          </h1>
          
          <p className="text-xl sm:text-2xl md:text-4xl text-gold-400 mb-4 font-serif px-2">
            {siteConfig.doctor.qualification}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="flex items-center gap-2 text-gold-300"
            >
              <Award className="w-6 h-6" />
              <span className="text-lg">{siteConfig.doctor.yearsExperience} Years Experience</span>
            </motion.div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="flex items-center gap-2 text-gold-300"
            >
              <Heart className="w-6 h-6" />
              <span className="text-lg">Expert Care</span>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 leading-relaxed mb-8 px-4">
            Specializing in <span className="text-gold-400 font-semibold">{siteConfig.doctor.specialty1}</span> and{' '}
            <span className="text-gold-400 font-semibold">{siteConfig.doctor.specialty2}</span> treatments
          </p>
          <p className="text-base sm:text-lg text-gray-400 px-4">
            {siteConfig.doctor.heroSubtext}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-12"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block"
          >
            <div className="w-6 h-10 border-2 border-gold-500 rounded-full flex justify-center">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-3 bg-gold-500 rounded-full mt-2"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

