'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="w-full py-16 md:py-32 px-6 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-foreground mb-6 sm:mb-8 tracking-tight">
              About Omári
            </h2>

            <div className="space-y-6 text-muted-foreground font-light leading-relaxed">
              <p>
                Omári represents a philosophy of refinement and elegance. Each fragrance is meticulously crafted to tell a story of sophistication, blending rare ingredients with innovative techniques.
              </p>

              <p>
                Our commitment to excellence means every detail matters—from the selection of the finest raw materials to the precise composition of each scent. We believe that a fragrance is more than a product; it&apos;s an expression of individuality.
              </p>

              <p>
                Discover the essence of luxury with Omári. Where tradition meets innovation, and every spritz is a moment of pure indulgence.
              </p>
            </div>

            <motion.div
              className="mt-8 pt-8 border-t border-border"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <p className="text-sm text-accent tracking-widest font-light">
                PREMIUM INGREDIENTS • SUSTAINABLE PRACTICES • ARTISAN CRAFTSMANSHIP
              </p>
            </motion.div>
          </motion.div>

          {/* Brand Logo Image */}
          <motion.div
            className="w-full aspect-square relative flex items-center justify-center rounded-sm overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <img src="/omarifav.PNG" alt="Omári Logo" className="object-cover w-full h-full opacity-90 shadow-2xl" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
