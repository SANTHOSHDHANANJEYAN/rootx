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
    <section className="bg-slate-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full bg-slate-200 px-4 py-1.5 text-sm font-medium text-slate-700"
          >
            <div className="h-2 w-2 rounded-full bg-indigo-600"></div>
            Why Choose RootX
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-8 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl"
          >
            Why Choose RootX?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-6 text-lg leading-8 text-slate-600"
          >
            Our vending machines deliver exceptional value through innovative technology,
            reliable performance, and comprehensive support.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
              className="group relative flex flex-col items-start rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 transition-all duration-200 hover:shadow-lg hover:ring-indigo-200"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-900 transition-colors duration-200 group-hover:bg-indigo-600">
                <benefit.icon className="h-6 w-6 text-white" aria-hidden="true" />
              </div>

              <h3 className="mt-6 text-lg font-semibold text-slate-900">
                {benefit.title}
              </h3>

              <p className="mt-2 text-slate-600 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
