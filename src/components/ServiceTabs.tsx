import React, { useState } from 'react';
import { Truck, Clock, Leaf, Shield } from 'lucide-react';

const services = [
  {
    id: 'delivery',
    title: 'Home Delivery',
    icon: Truck,
    description: 'Get fresh vegetables delivered to your doorstep within 2 hours of ordering.',
    features: ['Same-day delivery', 'Temperature controlled transport', 'Contactless delivery', 'Real-time tracking']
  },
  {
    id: 'fresh',
    title: 'Always Fresh',
    icon: Leaf,
    description: 'Our vegetables are harvested daily from local farms to ensure maximum freshness.',
    features: ['Daily harvest', 'No preservatives', 'Farm-to-table freshness', 'Quality guaranteed']
  },
  {
    id: 'quality',
    title: 'Quality Assured',
    icon: Shield,
    description: 'Every vegetable goes through strict quality checks before reaching your kitchen.',
    features: ['Hand-picked selection', 'Organic certification', 'Pesticide-free options', '100% satisfaction guarantee']
  },
  {
    id: 'timing',
    title: 'Flexible Timing',
    icon: Clock,
    description: 'Order anytime and choose your preferred delivery slot that fits your schedule.',
    features: ['24/7 ordering', 'Flexible delivery slots', 'Express delivery', 'Scheduled deliveries']
  }
];

const ServiceTabs = () => {
  const [activeTab, setActiveTab] = useState('delivery');

  const activeService = services.find(service => service.id === activeTab);

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're committed to bringing you the freshest vegetables with exceptional service
          </p>
        </div>

        <div className="flex flex-wrap justify-center mb-12">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`flex items-center space-x-2 px-6 py-3 m-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === service.id
                    ? 'bg-green-600 text-white shadow-lg transform scale-105'
                    : 'bg-white text-gray-700 hover:bg-green-50 hover:text-green-600 shadow-md'
                }`}
              >
                <IconComponent className="h-5 w-5" />
                <span>{service.title}</span>
              </button>
            );
          })}
        </div>

        {activeService && (
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 animate-fade-in">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-green-100 p-3 rounded-full">
                    <activeService.icon className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">{activeService.title}</h3>
                </div>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {activeService.description}
                </p>
                <ul className="space-y-3">
                  {activeService.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <div className="bg-green-500 rounded-full p-1">
                        <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-2xl p-8 text-white text-center">
                  <activeService.icon className="h-16 w-16 mx-auto mb-4 opacity-80" />
                  <h4 className="text-2xl font-bold mb-2">Experience the Difference</h4>
                  <p className="opacity-90">Join thousands of satisfied customers who trust us for their daily vegetable needs.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServiceTabs;