'use client';

import { motion } from 'framer-motion';
import { Brain, TrendingUp, Database, Zap } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

const highlights = [
  {
    icon: Brain,
    title: 'Data-Driven Problem Solver',
    description: 'Leveraging advanced analytics and machine learning to unlock actionable insights from complex supply chain data.',
  },
  {
    icon: TrendingUp,
    title: 'Large-Scale Forecasting',
    description: 'Experienced in multi-SKU demand forecasting across 3,600+ products, optimizing accuracy and inventory efficiency.',
  },
  {
    icon: Database,
    title: 'Predictive Analytics Expert',
    description: 'Building predictive models for demand planning, inventory optimization, and operational intelligence.',
  },
  {
    icon: Zap,
    title: 'Domain + ML Expertise',
    description: 'Bridging deep supply chain knowledge with machine learning to create systems that deliver measurable business impact.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          title="About"
          subtitle="Combining supply chain expertise with advanced analytics to drive operational excellence"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-12 md:mb-16"
        >
          <GlassCard hover={false} className="p-5 sm:p-6 md:p-8">
            <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed mb-4 sm:mb-5 md:mb-6">
              I&apos;m a Supply Chain Data Scientist and Machine Learning Engineer specializing in transforming
              complex operational challenges into predictive intelligence systems. With 4+ years of experience
              in demand planning and supply chain analytics, I develop data-driven solutions that optimize
              inventory, improve forecast accuracy, and enhance operational efficiency.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed mb-4 sm:mb-5 md:mb-6">
              My expertise spans large-scale SKU forecasting (3,600+ products), predictive modeling, statistical
              analysis, and building analytical frameworks that bridge the gap between supply chain operations
              and machine learning. I&apos;m passionate about leveraging advanced analytics to solve real-world
              problems that drive business value.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed">
              I specialize in time series forecasting, inventory optimization, demand sensing, and building
              scalable data pipelines that enable proactive decision-making. My approach combines rigorous
              statistical methods with practical business acumen to deliver solutions that are both technically
              sound and operationally viable.
            </p>
          </GlassCard>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <GlassCard>
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <highlight.icon className="text-blue-400" size={20} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-1.5 sm:mb-2 text-white">
                      {highlight.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-400">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
