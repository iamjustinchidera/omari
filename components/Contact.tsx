'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    const waNumber = "2349015070327";
    const text = `Hello Omári,\n\nMy name is ${formState.name}.\nPhone: ${formState.phone}\n\nMessage:\n${formState.message}`;
    const encodedText = encodeURIComponent(text);
    
    window.open(`https://wa.me/${waNumber}?text=${encodedText}`, '_blank');

    setFormState({ name: '', phone: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
    <section ref={ref} className="w-full py-16 md:py-32 px-6 md:px-8 bg-background">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-foreground tracking-tight mb-4">
            Get In Touch
          </h2>
          <p className="text-muted-foreground font-light">
            Have questions about our fragrances? We&apos;d love to hear from you.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Name Input */}
          <motion.div variants={itemVariants}>
            <label className="block text-sm text-foreground font-light tracking-wide mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formState.name}
              onChange={handleChange}
              required
              className="w-full bg-input border border-border text-foreground placeholder-muted-foreground px-4 py-3 focus:outline-none focus:border-accent transition-colors duration-300 font-light"
              placeholder="Your name"
            />
          </motion.div>

          {/* Phone Input */}
          <motion.div variants={itemVariants}>
            <label className="block text-sm text-foreground font-light tracking-wide mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formState.phone}
              onChange={handleChange}
              required
              className="w-full bg-input border border-border text-foreground placeholder-muted-foreground px-4 py-3 focus:outline-none focus:border-accent transition-colors duration-300 font-light"
              placeholder="Your number"
            />
          </motion.div>

          {/* Message Input */}
          <motion.div variants={itemVariants}>
            <label className="block text-sm text-foreground font-light tracking-wide mb-2">
              Message
            </label>
            <textarea
              name="message"
              value={formState.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full bg-input border border-border text-foreground placeholder-muted-foreground px-4 py-3 focus:outline-none focus:border-accent transition-colors duration-300 font-light resize-none"
              placeholder="Tell us what you think..."
            />
          </motion.div>

          {/* Submit Button */}
          <motion.div variants={itemVariants}>
            <button
              type="submit"
              className="w-full py-3 bg-accent text-accent-foreground font-light tracking-widest hover:bg-accent/90 transition-colors duration-300"
            >
              {isSubmitted ? 'THANK YOU!' : 'SEND MESSAGE'}
            </button>
          </motion.div>

          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isSubmitted ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            {isSubmitted && (
              <p className="text-accent text-sm font-light">
                Your message has been received. We&apos;ll get back to you soon.
              </p>
            )}
          </motion.div>
        </motion.form>

        {/* Contact Info */}
        <motion.div
          className="mt-12 md:mt-16 pt-10 md:pt-12 border-t border-border grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants}>
            <p className="text-accent font-light text-sm tracking-widest mb-2">
              WHATSAPP
            </p>
            <p className="text-foreground font-light">09015070327</p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <p className="text-accent font-light text-sm tracking-widest mb-2">
              PHONE
            </p>
            <p className="text-foreground font-light">09015070327</p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <p className="text-accent font-light text-sm tracking-widest mb-2">
              LOCATION
            </p>
            <p className="text-foreground font-light">Lagos, Nigeria</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
