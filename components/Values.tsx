'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Values() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const values = [
    { title: "Pure Ingredients", desc: "Sourced globally to ensure unparalleled quality." },
    { title: "Lasting Sillage", desc: "Designed to leave a memorable and lingering trail." },
    { title: "Artisan Craftsmanship", desc: "Hand-blended mastery in every single bottle." }
  ];

  return (
    <section ref={ref} className="w-full py-16 md:py-32 px-6 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Image Side */}
        <motion.div
          className="relative w-full aspect-[4/5] rounded-sm overflow-hidden"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <img 
            src="/omari5.jpeg" 
            alt="Brand Values" 
            className="object-cover w-full h-full opacity-90 shadow-2xl" 
          />
        </motion.div>

        {/* Content Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-foreground mb-8 md:mb-12 tracking-tight">
            Our Quality
          </h2>
          
          <div className="space-y-10">
            {values.map((v, i) => (
              <motion.div 
                key={i} 
                className="border-b border-border pb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.2 + (i * 0.2) }}
              >
                <h3 className="text-2xl font-serif text-foreground mb-3">{v.title}</h3>
                <p className="text-muted-foreground font-light tracking-wide">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
