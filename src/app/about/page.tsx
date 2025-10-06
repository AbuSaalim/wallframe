'use client'

import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Button from '@/components/ui/Button'

gsap.registerPlugin(ScrollTrigger)

export default function AboutPage() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const imageContainerRef = useRef(null)
  const textRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8])

  // Scroll-based image position
  const { scrollYProgress: imageScrollProgress } = useScroll({
    target: imageContainerRef,
    offset: ["start end", "end start"]
  })

  const imageX = useTransform(imageScrollProgress, [0, 1], [-200, 0])
  const imageOpacity = useTransform(imageScrollProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 1])

  useEffect(() => {
    // Title animation
    gsap.from(titleRef.current, {
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 80%",
        end: "top 20%",
        scrub: 1,
      },
      y: 100,
      opacity: 0,
      duration: 1.5,
    })

    // Text stagger animation
    gsap.from(".text-reveal", {
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 80%",
        end: "top 30%",
        scrub: 1,
      },
      y: 50,
      opacity: 0,
      stagger: 0.2,
    })
  }, [])

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <motion.section 
        ref={sectionRef}
        style={{ opacity, scale }}
        className="relative h-[30vh] flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white"></div>
        
        <motion.div 
          ref={titleRef}
          className="relative z-10 text-center px-4"
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-light tracking-wider mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            About Us
          </motion.h1>
          
          <motion.div 
            className="w-24 h-[2px] bg-black mx-auto mb-8"
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 1, delay: 0.5 }}
          ></motion.div>
          
          <motion.p 
            className="text-lg md:text-xl text-gray-600 tracking-wide font-light max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            Crafting Luxury Experiences Since 2020
          </motion.p>
        </motion.div>
      </motion.section>

      {/* Story Section with Scroll-based Image Animation */}
      <section className="container mx-auto px-6 lg:px-12 py-16 lg:py-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Image with Scroll-based Animation */}
          <motion.div 
            ref={imageContainerRef}
            style={{ x: imageX, opacity: imageOpacity }}
            className="relative h-[400px] lg:h-[500px] overflow-hidden rounded-lg shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800" 
              alt="Store" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </motion.div>

          {/* Text Content */}
          <div ref={textRef} className="space-y-6">
            <motion.h2 
              className="text-reveal text-4xl md:text-5xl font-light tracking-wide"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Our Story
            </motion.h2>
            
            <motion.p className="text-reveal text-base md:text-lg text-gray-700 leading-relaxed">
              Welcome to our luxury e-commerce store, where elegance meets exceptional quality. 
              Founded with a passion for curating the finest products, we have built a reputation 
              for delivering unparalleled shopping experiences.
            </motion.p>
            
            <motion.p className="text-reveal text-base md:text-lg text-gray-700 leading-relaxed">
              Our mission is to make online shopping not just easy, but truly enjoyable for 
              everyone. We carefully select each product to ensure it meets our rigorous standards 
              of craftsmanship and design.
            </motion.p>
            
            <motion.p className="text-reveal text-base md:text-lg text-gray-700 leading-relaxed">
              Every item in our collection tells a story of dedication, artistry, and timeless appeal. 
              We believe that luxury should be accessible, and shopping should be an experience to remember.
            </motion.p>

            <motion.button 
              className="text-reveal mt-6 px-8 py-3 bg-black text-white uppercase tracking-widest text-sm hover:bg-gray-800 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Our Collection
            </motion.button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
        <Button/>
    </div>
  )
}
