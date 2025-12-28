'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 md:py-32 bg-slate-900 text-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-amber-200">
              A Symphony of Luxury
            </h2>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              Nestled in the heart of the city, The Grand Luminaire stands as a beacon of sophistication and refined hospitality. Our commitment to excellence has made us the preferred destination for discerning travelers seeking an unparalleled experience.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Every detail has been meticulously crafted to provide you with comfort, elegance, and memories that last a lifetime. From our world-class amenities to our attentive service, we invite you to discover the art of luxury living.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-96 md:h-[500px] overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80"
              alt="Hotel Interior"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}