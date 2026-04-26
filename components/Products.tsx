'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const products = [
  {
    id: 1,
    name: 'Midnight Elegance',
    price: '₦75,000',
    description: 'A sophisticated blend of night-blooming flowers and amber',
    image: '/omari1.PNG',
  },
  {
    id: 2,
    name: 'Golden Hour',
    price: '₦65,000',
    description: 'Warm spices with hints of vanilla and sandalwood',
    image: '/omari2.PNG',
  },
  {
    id: 3,
    name: 'Crystal Waters',
    price: '₦68,500',
    description: 'Fresh aquatic notes with subtle citrus undertones',
    image: '/omari3.PNG',
  },
  {
    id: 4,
    name: 'Noir Passion',
    price: '₦80,000',
    description: 'Intense and mysterious with dark florals and musk',
    image: '/omari4.jpeg',
  },
];

export default function Products() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section ref={ref} id="products" className="w-full py-16 md:py-32 px-6 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-foreground tracking-tight">
            Our Collection
          </h2>
          <motion.div
            className="h-1 w-24 bg-accent mt-4"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ originX: 0 }}
          />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className="group cursor-pointer"
            >
              <motion.div
                className="relative w-full aspect-square bg-gradient-to-br from-muted to-input border border-border mb-6 flex items-center justify-center rounded-sm overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img src={product.image} alt={product.name} className="object-cover w-full h-full opacity-90 transition-transform duration-700 group-hover:scale-110" />

                {/* Hover Overlay */}
                <motion.div
                  className="absolute inset-0 bg-accent/5 backdrop-blur-sm flex items-end justify-center pb-6"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <button className="px-6 py-2 bg-accent text-accent-foreground text-xs tracking-widest font-light hover:bg-accent/90 transition-colors">
                    VIEW DETAILS
                  </button>
                </motion.div>
              </motion.div>

              <div>
                <h3 className="text-lg text-foreground font-light tracking-wide mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground font-light mb-3">
                  {product.description}
                </p>
                <p className="text-accent font-light">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
