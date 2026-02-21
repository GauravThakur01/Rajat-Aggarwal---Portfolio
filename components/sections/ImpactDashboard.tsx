'use client';

import { motion } from 'framer-motion';
import AnimatedCounter from '../ui/AnimatedCounter';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

const metrics = [
  {
    value: 3600,
    suffix: '+',
    label: 'SKUs Modeled',
    description: 'Large-scale demand forecasting across diverse product portfolio',
  },
  {
    value: 145,
    suffix: '%',
    label: 'Warehouse Performance',
    description: 'Improvement in operational efficiency metrics',
  },
  {
    value: 5.7,
    suffix: '%',
    decimals: 1,
    label: 'Service Level Increase',
    description: 'From 88.6% to 94.3% through optimization',
  },
  {
    prefix: '$',
    value: 15,
    label: 'Cost Reduction',
    description: 'Per pallet through process optimization',
  },
  {
    value: 4,
    suffix: '+',
    label: 'Years Experience',
    description: 'In supply chain analytics and data science',
  },
  {
    value: 35,
    suffix: '%',
    label: 'NPI Forecast Accuracy',
    description: 'Improvement for new product introductions',
  },
];

export default function ImpactDashboard() {
  return (
    <section id="impact" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-b from-blue-950/20 to-transparent">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          title="Impact Dashboard"
          subtitle="Quantifiable results from data-driven supply chain optimization initiatives"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="text-center h-full">
                <div className="mb-3 sm:mb-4">
                  <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold gradient-text mb-2">
                    <AnimatedCounter
                      end={metric.value}
                      suffix={metric.suffix}
                      prefix={metric.prefix}
                      decimals={metric.decimals || 0}
                      duration={2.5}
                    />
                  </div>
                  <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white mb-1.5 sm:mb-2">
                    {metric.label}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm">
                    {metric.description}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 sm:mt-10 md:mt-12"
        >
          <GlassCard className="p-5 sm:p-6 md:p-8 text-center" hover={false}>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4 gradient-text">
              Data-Driven Results
            </h3>
            <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-3xl mx-auto">
              Every metric represents a real-world business problem solved through the systematic
              application of analytics, statistical modeling, and machine learning. These outcomes
              demonstrate the tangible value of combining supply chain domain expertise with
              advanced data science capabilities.
            </p>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
