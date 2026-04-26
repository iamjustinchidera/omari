'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function VideoSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="w-full py-16 md:py-32 px-6 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="relative w-full aspect-video bg-gradient-to-b from-muted via-input to-background border border-border rounded-sm overflow-hidden flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Image Replacement */}
          <img
            src="/omari1.PNG"
            alt="The Art of Perfumery"
            className="absolute inset-0 object-cover w-full h-full opacity-90"
          />

          {/* Text Overlay */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background via-background/80 to-transparent p-8 text-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="text-2xl sm:text-3xl font-light tracking-wide mb-2">
              The Art of Perfumery
            </h3>
            <p className="text-muted-foreground font-light">
              Discover the meticulous craftsmanship behind every Omári fragrance
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
