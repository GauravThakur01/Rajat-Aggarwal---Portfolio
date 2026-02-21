'use client';

import { motion } from 'framer-motion';
import { BookOpen, Zap, Target } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

const learningAreas = [
  {
    icon: BookOpen,
    title: 'Applied Machine Learning in Supply Chain',
    areas: [
      'Advanced time series forecasting (SARIMA, Prophet, LSTM)',
      'Ensemble methods for demand prediction',
      'Reinforcement learning for inventory optimization',
      'Deep learning for demand sensing',
    ],
    color: 'blue',
  },
  {
    icon: Zap,
    title: 'Forecasting Model Experimentation',
    areas: [
      'Hybrid models combining statistical and ML approaches',
      'Feature engineering for supply chain data',
      'Multi-horizon forecasting techniques',
      'Probabilistic forecasting and uncertainty quantification',
    ],
    color: 'purple',
  },
  {
    icon: Target,
    title: 'Operations Optimization Algorithms',
    areas: [
      'Linear programming for supply chain optimization',
      'Multi-objective optimization in S&OP',
      'Simulation and scenario analysis',
      'Prescriptive analytics for decision support',
    ],
    color: 'green',
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; glow: string }> = {
  blue: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    border: 'border-blue-500/30',
    glow: 'shadow-blue-500/20',
  },
  purple: {
    bg: 'bg-purple-500/10',
    text: 'text-purple-400',
    border: 'border-purple-500/30',
    glow: 'shadow-purple-500/20',
  },
  green: {
    bg: 'bg-green-500/10',
    text: 'text-green-400',
    border: 'border-green-500/30',
    glow: 'shadow-green-500/20',
  },
};

export default function Research() {
  return (
    <section id="research" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          title="Research & Continuous Learning"
          subtitle="Actively building expertise at the intersection of supply chain and advanced analytics"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-10 md:mb-12"
        >
          <GlassCard className="p-5 sm:p-6 md:p-8 text-center" hover={false}>
            <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed">
              I&apos;m committed to staying at the forefront of supply chain analytics and machine learning.
              My focus is on exploring cutting-edge techniques and translating academic research into
              practical, production-ready solutions that solve real-world business problems.
            </p>
          </GlassCard>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {learningAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <GlassCard className={`h-full border-2 ${colorMap[area.color].border} ${colorMap[area.color].glow} shadow-xl`}>
                <div className="flex flex-col items-center text-center mb-4 sm:mb-5 md:mb-6">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl ${
                      colorMap[area.color].bg
                    } flex items-center justify-center mb-3 sm:mb-4`}
                  >
                    <area.icon
                      className={colorMap[area.color].text}
                      size={28}
                    />
                  </div>
                  <h3 className={`text-base sm:text-lg md:text-xl font-bold ${colorMap[area.color].text}`}>
                    {area.title}
                  </h3>
                </div>

                <ul className="space-y-2 sm:space-y-3">
                  {area.areas.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + i * 0.05 }}
                      className="flex items-start gap-2 text-gray-300 text-xs sm:text-sm"
                    >
                      <span className={`${colorMap[area.color].text} mt-0.5 flex-shrink-0`}>▹</span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
