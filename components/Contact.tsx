'use client'

import { motion } from 'framer-motion'

export default function Contact() {

  return (
    <section id="contact" className="py-32 px-4 relative w-full">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6">
            <span className="luxury-text">Get In Touch</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to begin your healing journey? Contact us today
          </p>
        </motion.div>

        <div className="flex justify-center mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-2xl"
          >
            <div className="glass rounded-2xl p-8">
              <h3 className="text-3xl font-serif font-semibold mb-8 text-gold-400 text-center">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                <motion.a
                  href="tel:+919673777998"
                  whileHover={{ x: 5 }}
                  className="flex items-center text-gray-300 hover:text-gold-400 transition-colors group"
                >
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <p className="text-lg font-semibold">+91 9673777998</p>
                  </div>
                </motion.a>

                <motion.a
                  href="mailto:dubeypooname3112@gmail.com"
                  whileHover={{ x: 5 }}
                  className="flex items-center text-gray-300 hover:text-gold-400 transition-colors group"
                >
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="text-lg font-semibold">dubeypooname3112@gmail.com</p>
                  </div>
                </motion.a>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center text-gray-300 group"
                >
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="text-lg font-semibold">Mumbai, India</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

