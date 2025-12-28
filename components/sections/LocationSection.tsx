'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import { CONTACT_INFO, NEARBY_LANDMARKS } from '@/lib/constants';

export default function LocationSection() {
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
          Our Location
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="bg-slate-800 p-8 shadow-xl"
          >
            <h3 className="text-2xl font-serif text-amber-200 mb-6">
              Visit Us
            </h3>
            
            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-start">
                <MapPin className="text-amber-400 mr-4 mt-1 flex-shrink-0" size={24} />
                <div>
                  <p className="text-white font-medium">Address</p>
                  <p className="text-gray-300">{CONTACT_INFO.address}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start">
                <Phone className="text-amber-400 mr-4 mt-1 flex-shrink-0" size={24} />
                <div>
                  <p className="text-white font-medium">Phone</p>
                  <p className="text-gray-300">{CONTACT_INFO.phone}</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start">
                <Mail className="text-amber-400 mr-4 mt-1 flex-shrink-0" size={24} />
                <div>
                  <p className="text-white font-medium">Email</p>
                  <p className="text-gray-300">{CONTACT_INFO.email}</p>
                </div>
              </div>
            </div>

            {/* Nearby Landmarks */}
            <div className="mt-8">
              <h4 className="text-white font-medium mb-3">Nearby Landmarks</h4>
              <ul className="text-gray-300 space-y-2">
                {NEARBY_LANDMARKS.map((landmark, idx) => (
                  <li key={idx}>• {landmark}</li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-96 md:h-full bg-slate-800 shadow-xl overflow-hidden"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9476519598093!2d-73.99185368459395!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1635959552000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Hotel Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}