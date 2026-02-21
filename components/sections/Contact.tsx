'use client';

import { motion } from 'framer-motion';
import { Mail, Linkedin, Phone, Github } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'rajataggarwal1910@gmail.com',
    href: 'mailto:rajataggarwal1910@gmail.com',
    color: 'blue',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/rajataggarwal1910',
    href: 'https://linkedin.com/in/rajataggarwal1910',
    color: 'blue',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
    color: 'green',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/rajataggarwal1910',
    href: 'https://github.com/rajataggarwal1910',
    color: 'purple',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-b from-transparent to-blue-950/30">
      <div className="container mx-auto max-w-4xl">
        <SectionHeading
          title="Get in Touch"
          subtitle="Let's discuss how data science can transform your supply chain operations"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-10 md:mb-12"
        >
          <GlassCard className="p-5 sm:p-6 md:p-8 text-center" hover={false}>
            <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed mb-4 sm:mb-5 md:mb-6">
              I&apos;m always interested in discussing new opportunities, challenging projects, or
              collaborations in the supply chain analytics and machine learning space. Whether
              you&apos;re looking to optimize your forecasting systems, build predictive models, or
              explore data-driven supply chain solutions, I&apos;d love to hear from you.
            </p>
            <div className="inline-block px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 text-xs sm:text-sm">
              <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
              Available for Opportunities
            </div>
          </GlassCard>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10 md:mb-12">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.label}
              href={method.href}
              target={method.href.startsWith('http') ? '_blank' : undefined}
              rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="block"
            >
              <GlassCard className="group">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors flex-shrink-0">
                    <method.icon className="text-blue-400" size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-400 mb-1">
                      {method.label}
                    </h3>
                    <p className="text-sm sm:text-base text-white truncate group-hover:text-blue-400 transition-colors">
                      {method.value}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <a
            href="mailto:rajataggarwal1910@gmail.com"
            className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50"
          >
            Send a Message
          </a>
        </motion.div>
      </div>
    </section>
  );
}
