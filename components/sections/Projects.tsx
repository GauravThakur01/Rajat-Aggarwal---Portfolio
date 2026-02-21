'use client';

import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, Package, Lightbulb, Settings } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';

// Mock data for visualizations
const forecastData = [
  { month: 'Jan', actual: 850, forecast: 820 },
  { month: 'Feb', actual: 920, forecast: 900 },
  { month: 'Mar', actual: 1050, forecast: 1030 },
  { month: 'Apr', actual: 980, forecast: 1000 },
  { month: 'May', actual: 1150, forecast: 1140 },
  { month: 'Jun', actual: 1280, forecast: 1260 },
];

const inventoryData = [
  { category: 'Before', serviceLevel: 88.6, stockout: 11.4 },
  { category: 'After', serviceLevel: 94.3, stockout: 5.7 },
];

const npiData = [
  { week: 'W1', demand: 45 },
  { week: 'W2', demand: 78 },
  { week: 'W3', demand: 120 },
  { week: 'W4', demand: 156 },
  { week: 'W5', demand: 180 },
  { week: 'W6', demand: 195 },
];

const yieldData = [
  { stage: 'Stage 1', before: 92, after: 96 },
  { stage: 'Stage 2', before: 88, after: 94 },
  { stage: 'Stage 3', before: 85, after: 92 },
  { stage: 'Stage 4', before: 90, after: 95 },
];

const projects = [
  {
    icon: TrendingUp,
    title: 'Large-Scale Demand Forecasting Engine',
    problem: 'Multi-SKU demand forecasting across 3,600+ products with varying demand patterns, seasonality, and lifecycle stages.',
    inputs: 'Historical sales data, promotional calendars, product lifecycle indicators, seasonal indices, external market factors',
    approach: 'Developed hierarchical forecasting models with SKU segmentation based on demand patterns. Implemented statistical forecasting with seasonal decomposition, trend analysis, and promotional impact modeling.',
    methods: 'Time series analysis, ARIMA-based models, seasonal decomposition, exponential smoothing, promotional lift analysis, ABC/XYZ classification',
    impact: [
      'Improved forecast accuracy for high-velocity SKUs',
      'Reduced forecast bias through systematic error analysis',
      'Enabled proactive inventory positioning',
      'Optimized production planning cycles',
    ],
    data: forecastData,
    chartType: 'line',
  },
  {
    icon: Package,
    title: 'Inventory Optimization & Service-Level Prediction',
    problem: 'Service level at 88.6% with frequent stockouts impacting customer satisfaction and revenue. Need to optimize safety stock while minimizing working capital.',
    inputs: 'SKU-level demand variability, lead time data, service level targets, carrying costs, stockout penalty costs',
    approach: 'Built probabilistic inventory models incorporating demand uncertainty and lead time variability. Implemented safety stock optimization using service-level constraints and cost minimization.',
    methods: 'Safety stock modeling, service-level optimization, demand variability analysis, lead time analysis, reorder point calculation, Economic Order Quantity (EOQ) optimization',
    impact: [
      'Increased service level from 88.6% to 94.3% (+5.7%)',
      'Reduced stockout incidents by 50%',
      'Optimized working capital allocation',
      'Improved customer satisfaction metrics',
    ],
    data: inventoryData,
    chartType: 'bar',
  },
  {
    icon: Lightbulb,
    title: 'New Product Introduction Predictive Framework',
    problem: 'Cold-start forecasting for new product launches with no historical data. Need to predict demand ramp-up patterns and optimize initial inventory positioning.',
    inputs: 'Analogous product data, market research, product attributes, launch parameters, lifecycle curves, pre-launch indicators',
    approach: 'Developed similarity-based forecasting using product attribute matching and lifecycle curve modeling. Created demand ramp-up prediction models based on comparable product launches.',
    methods: 'Similarity analysis, lifecycle curve fitting, attribute-based forecasting, clustering analysis, ramp-up pattern recognition, demand sensing',
    impact: [
      'Improved new product forecast accuracy by 35%',
      'Reduced inventory write-offs for slow movers',
      'Optimized launch inventory positioning',
      'Enabled data-driven launch planning',
    ],
    data: npiData,
    chartType: 'area',
  },
  {
    icon: Settings,
    title: 'Manufacturing Process Yield Optimization',
    problem: 'Process yield variability causing production inefficiencies and increased costs. Need to identify root causes and optimize process parameters.',
    inputs: 'Process parameters, quality metrics, production logs, equipment data, material specifications, environmental factors',
    approach: 'Implemented statistical process control and variance analysis to identify key drivers of yield loss. Built predictive models to optimize process parameters.',
    methods: 'Statistical Process Control (SPC), control charts, variance analysis, root cause analysis, process capability analysis, parameter optimization',
    impact: [
      'Improved overall process yield by 4-8%',
      'Reduced material waste and scrap',
      'Achieved $15 cost reduction per pallet',
      'Enhanced process stability and predictability',
    ],
    data: yieldData,
    chartType: 'comparison',
  },
];

const ChartComponent = ({ project }: { project: typeof projects[0] }) => {
  if (project.chartType === 'line') {
    return (
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={project.data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="month" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
          <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(10, 22, 40, 0.9)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          <Line type="monotone" dataKey="actual" stroke="#60A5FA" strokeWidth={2} name="Actual Demand" />
          <Line type="monotone" dataKey="forecast" stroke="#34D399" strokeWidth={2} name="Forecasted Demand" />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  if (project.chartType === 'bar') {
    return (
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={project.data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="category" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
          <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(10, 22, 40, 0.9)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          <Bar dataKey="serviceLevel" fill="#60A5FA" name="Service Level %" />
          <Bar dataKey="stockout" fill="#F87171" name="Stockout %" />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (project.chartType === 'area') {
    return (
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={project.data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="week" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
          <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(10, 22, 40, 0.9)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Area type="monotone" dataKey="demand" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.6} name="Demand Ramp-Up" />
        </AreaChart>
      </ResponsiveContainer>
    );
  }

  if (project.chartType === 'comparison') {
    return (
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={project.data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="stage" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
          <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(10, 22, 40, 0.9)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          <Bar dataKey="before" fill="#9CA3AF" name="Before Optimization" />
          <Bar dataKey="after" fill="#34D399" name="After Optimization" />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  return null;
};

export default function Projects() {
  return (
    <section id="projects" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-b from-transparent to-blue-950/20">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          title="Featured Projects"
          subtitle="Case studies demonstrating the application of analytics and machine learning to supply chain challenges"
        />

        <div className="space-y-8 sm:space-y-10 md:space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <GlassCard className="p-5 sm:p-6 md:p-8">
                <div className="flex items-start gap-3 sm:gap-4 mb-5 sm:mb-6">
                  <div className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <project.icon className="text-blue-400" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-6 sm:gap-7 md:gap-8">
                  <div className="space-y-4 sm:space-y-5 md:space-y-6">
                    <div>
                      <h4 className="text-sm sm:text-base md:text-lg font-semibold text-blue-400 mb-2">Business Problem</h4>
                      <p className="text-gray-300 text-xs sm:text-sm md:text-base">{project.problem}</p>
                    </div>

                    <div>
                      <h4 className="text-sm sm:text-base md:text-lg font-semibold text-blue-400 mb-2">Data Inputs</h4>
                      <p className="text-gray-300 text-xs sm:text-sm md:text-base">{project.inputs}</p>
                    </div>

                    <div>
                      <h4 className="text-sm sm:text-base md:text-lg font-semibold text-blue-400 mb-2">Analytical Approach</h4>
                      <p className="text-gray-300 text-xs sm:text-sm md:text-base">{project.approach}</p>
                    </div>

                    <div>
                      <h4 className="text-sm sm:text-base md:text-lg font-semibold text-blue-400 mb-2">Methods & Techniques</h4>
                      <p className="text-gray-300 text-xs sm:text-sm md:text-base">{project.methods}</p>
                    </div>
                  </div>

                  <div className="space-y-4 sm:space-y-5 md:space-y-6">
                    <div>
                      <h4 className="text-sm sm:text-base md:text-lg font-semibold text-blue-400 mb-3 sm:mb-4">Visual Analysis</h4>
                      <div className="bg-black/20 rounded-xl p-3 sm:p-4">
                        <ChartComponent project={project} />
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm sm:text-base md:text-lg font-semibold text-blue-400 mb-2 sm:mb-3">Measurable Impact</h4>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {project.impact.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-gray-300 text-xs sm:text-sm md:text-base">
                            <span className="text-green-400 mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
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
