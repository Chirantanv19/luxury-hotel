'use client';

import { motion } from 'framer-motion';
import { CONTACT_INFO, SOCIAL_LINKS } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-12">
      <div className="container mx-auto px-4 md:px-8">
        {/* Footer Content Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-3xl font-serif text-amber-200 mb-4">
              The Grand Luminaire
            </h3>
            <p className="text-gray-400">
              Where Elegance Meets Excellence
            </p>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="text-lg font-medium mb-4 text-amber-200">
              Contact
            </h4>
            <div className="space-y-2 text-gray-400">
              <p>{CONTACT_INFO.phone}</p>
              <p>{CONTACT_INFO.email}</p>
              <p>{CONTACT_INFO.address}</p>
            </div>
          </div>

          {/* Social Section */}
          <div>
            <h4 className="text-lg font-medium mb-4 text-amber-200">
              Follow Us
            </h4>
            <div className="flex space-x-4">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                
                return (
                  <motion.a
                    key={social.name}
                    whileHover={{ scale: 1.2, y: -2 }}
                    href={social.url}
                    className="text-gray-400 hover:text-amber-400 transition-colors"
                    aria-label={social.name}
                  >
                    <Icon size={24} />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} The Grand Luminaire. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}