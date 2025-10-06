'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

interface Button {
  backgroundImage?: string
  title?: string
  buttonText?: string
  buttonLink?: string
  height?: string
  className?: string
}

export default function Button({
  backgroundImage = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200',
  title = 'Ready to Experience Luxury?',
  buttonText = 'Start Shopping',
  buttonLink = '/products',
  height = 'h-[350px]',
  className = ''
}: Button) {
  return (
    <section className={`relative ${height} overflow-hidden mt-16 ${className}`}>
      <motion.div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        initial={{ scale: 1.2 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </motion.div>

      <motion.div 
        className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center px-4"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-light mb-6 tracking-wide">
          {title}
        </h2>
        <Link href={buttonLink}>
          <motion.button 
            className="px-10 py-3 bg-white text-black uppercase tracking-widest text-sm font-light hover:bg-gray-100 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {buttonText}
          </motion.button>
        </Link>
      </motion.div>
    </section>
  )
}
