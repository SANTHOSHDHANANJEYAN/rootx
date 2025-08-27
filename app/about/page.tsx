'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { 
  UserGroupIcon,
  LightBulbIcon,
  TruckIcon,
  HeartIcon 
} from '@heroicons/react/24/outline';

const values = [
  {
    icon: LightBulbIcon,
    title: 'Innovation',
    description: 'We constantly push the boundaries of vending technology to deliver cutting-edge solutions.'
  },
  {
    icon: UserGroupIcon,
    title: 'Customer Focus',
    description: 'Our customers are at the heart of everything we do. Their success drives our innovation.'
  },
  {
    icon: TruckIcon,
    title: 'Reliability',
    description: 'We build machines that work tirelessly, day and night, to serve your customers consistently.'
  },
  {
    icon: HeartIcon,
    title: 'Quality',
    description: 'Every RootX machine is crafted with premium materials and undergoes rigorous testing.'
  }
];

const stats = [
  { number: '10,000+', label: 'Machines Deployed' },
  { number: '500+', label: 'Happy Customers' },
  { number: '15+', label: 'Years Experience' },
  { number: '99.8%', label: 'Uptime Guarantee' }
];

export default function AboutPage() {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-6">About RootX</h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            For over 15 years, RootX has been at the forefront of vending machine innovation, 
            transforming how businesses serve their customers with smart, reliable, and profitable solutions.
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Founded in 2008 by a team of engineers and business visionaries, RootX emerged 
              from a simple observation: traditional vending machines weren't keeping pace 
              with the digital revolution.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We set out to create machines that weren't just dispensers, but intelligent 
              retail platforms that could adapt to customer preferences, manage inventory 
              automatically, and provide valuable business insights.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, RootX machines operate in offices, hospitals, universities, and retail 
              locations across the country, serving millions of customers and generating 
              substantial revenue for our partners.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-96 rounded-lg overflow-hidden shadow-xl"
          >
            <Image
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="RootX Team"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-[#627d6a] rounded-2xl p-12 mb-20 text-white"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-4xl lg:text-5xl font-bold mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-green-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core principles guide everything we do and shape the way we serve our customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-gray-50 rounded-lg"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#627d6a] text-white rounded-lg mb-4">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-gray-50 rounded-2xl p-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Transform Your Business?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of successful businesses who trust RootX for their vending solutions. 
            Let's discuss how we can help you increase revenue and improve customer satisfaction.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#627d6a] text-white font-semibold rounded-lg hover:bg-[#4a5d52] transition-colors"
          >
            Get Started Today
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
}