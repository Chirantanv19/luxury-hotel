'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { AMENITIES } from '@/lib/constants';

export default function AmenitiesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 md:py-32 bg-slate-900">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-serif text-center mb-16 text-amber-200"
        >
          World-Class Amenities
        </motion.h2>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {AMENITIES.map((amenity, idx) => {
            const Icon = amenity.icon;
            
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex flex-col items-center text-center group cursor-pointer"
              >
                {/* Icon */}
                <div className="text-amber-400 mb-4 group-hover:text-amber-300 transition-colors duration-300">
                  <Icon size={40} />
                </div>

                {/* Title */}
                <p className="text-white text-sm md:text-base">
                  {amenity.title}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}