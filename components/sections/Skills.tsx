'use client';

import { motion } from 'framer-motion';
import { Brain, Code, TrendingUp } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

const skillCategories = [
  {
    icon: Brain,
    title: 'Machine Learning & Analytics',
    color: 'blue',
    skills: [
      'Time Series Forecasting',
      'Regression Models',
      'Predictive Analytics',
      'Optimization Modeling',
      'Statistical Analysis',
      'Feature Engineering',
      'Model Validation',
      'Ensemble Methods',
    ],
  },
  {
    icon: Code,
    title: 'Data Tools & Technologies',
    color: 'purple',
    skills: [
      'Python (Pandas, NumPy, Scikit-learn)',
      'Power BI',
      'Excel (Advanced Analytics)',
      'SAP ERP',
      'SQL',
      'Data Visualization',
      'ETL Pipelines',
      'Statistical Software',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Supply Chain Domain Expertise',
    color: 'green',
    skills: [
      'Demand Planning',
      'Sales & Operations Planning (S&OP)',
      'Inventory Optimization',
      'Replenishment Systems',
      'Material Requirements Planning (MRP)',
      'Supply Chain Analytics',
      'Process Optimization',
      'KPI Development',
    ],
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  blue: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    border: 'border-blue-500/30',
  },
  purple: {
    bg: 'bg-purple-500/10',
    text: 'text-purple-400',
    border: 'border-purple-500/30',
  },
  green: {
    bg: 'bg-green-500/10',
    text: 'text-green-400',
    border: 'border-green-500/30',
  },
};

export default function Skills() {
  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          title="Skills & Expertise"
          subtitle="Technical capabilities spanning machine learning, data engineering, and supply chain operations"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <GlassCard className="h-full">
                <div className="flex flex-col items-center text-center mb-4 sm:mb-5 md:mb-6">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl ${
                      colorMap[category.color].bg
                    } flex items-center justify-center mb-3 sm:mb-4`}
                  >
                    <category.icon
                      className={colorMap[category.color].text}
                      size={28}
                    />
                  </div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                      className={`px-2.5 py-1.5 sm:px-3 rounded-lg text-xs sm:text-sm ${
                        colorMap[category.color].bg
                      } ${colorMap[category.color].text} border ${
                        colorMap[category.color].border
                      } hover:scale-105 transition-transform cursor-default`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
