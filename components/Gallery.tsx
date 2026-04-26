'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const galleryImages = [
  { id: 1, span: 'md:col-span-2 md:row-span-2' },
  { id: 2 },
  { id: 3 },
  { id: 4 },
  { id: 5 },
  { id: 6, span: 'md:col-span-2' },
];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
        ease: 'easeOut',
      },
    }),
  };

  return (
    <section ref={ref} className="w-full py-32 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light text-foreground tracking-tight">
            Gallery
          </h2>
          <motion.div
            className="h-1 w-24 bg-accent mt-4"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ originX: 0 }}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px] md:auto-rows-[300px]">
          {galleryImages.map((item, index) => (
            <motion.div
              key={item.id}
              className={`${item.span || ''} relative bg-gradient-to-br from-muted to-input border border-border rounded-sm overflow-hidden group cursor-pointer flex items-center justify-center`}
              custom={index}
              variants={itemVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center text-muted-foreground text-sm">
                <p>{'[GALLERY IMAGE]'}</p>
                <p className="text-xs mt-2">Add image #{item.id}</p>
              </div>

              {/* Hover Overlay */}
              <motion.div
                className="absolute inset-0 bg-accent/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
