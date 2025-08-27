'use client';

import { motion } from 'framer-motion';
import { 
  CurrencyDollarIcon, 
  ClockIcon, 
  ShieldCheckIcon, 
  ChartBarIcon,
  CogIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

const benefits = [
  {
    icon: CurrencyDollarIcon,
    title: 'Increase Revenue',
    description: 'Generate passive income with 24/7 automated sales and minimal overhead costs.'
  },
  {
    icon: ClockIcon,
    title: 'Save Time',
    description: 'Automated inventory management and remote monitoring reduce maintenance time.'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Reliable Security',
    description: 'Advanced anti-theft features and secure payment processing protect your investment.'
  },
  {
    icon: ChartBarIcon,
    title: 'Real-time Analytics',
    description: 'Track sales, inventory, and performance with comprehensive reporting dashboards.'
  },
  {
    icon: CogIcon,
    title: 'Easy Maintenance',
    description: 'User-friendly design and remote diagnostics make upkeep simple and cost-effective.'
  },
  {
    icon: GlobeAltIcon,
    title: 'Modern Payment',
    description: 'Accept all payment methods including contactless, mobile, and cryptocurrency.'
  }
];

export default function Benefits() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose RootX?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our vending machines deliver exceptional value through innovative technology, 
            reliable performance, and comprehensive support.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-[#627d6a] text-white rounded-lg mb-4">
                <benefit.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}