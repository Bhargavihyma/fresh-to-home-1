import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-green-600 to-green-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ready for Fresh Vegetables?
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Order now and get the freshest vegetables from local farms delivered to your doorstep today!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-center text-white">
            <Phone className="h-12 w-12 mx-auto mb-4 text-green-200" />
            <h3 className="text-xl font-semibold mb-2">Call Us Now</h3>
            <p className="opacity-90 mb-3">+1 (555) 123-4567</p>
            <p className="text-sm opacity-75">Available 24/7 for orders</p>
          </div>
          
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-center text-white">
            <MapPin className="h-12 w-12 mx-auto mb-4 text-green-200" />
            <h3 className="text-xl font-semibold mb-2">Visit Our Market</h3>
            <p className="opacity-90 mb-3">123 Fresh Market St.</p>
            <p className="text-sm opacity-75">Downtown Area</p>
          </div>
          
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-center text-white">
            <Clock className="h-12 w-12 mx-auto mb-4 text-green-200" />
            <h3 className="text-xl font-semibold mb-2">Market Hours</h3>
            <p className="opacity-90 mb-3">6:00 AM - 9:00 PM</p>
            <p className="text-sm opacity-75">Monday to Sunday</p>
          </div>
        </div>

        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
              Order Online Now
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105">
              View Our Catalog
            </button>
          </div>
          <p className="text-white opacity-75 mt-6 text-sm">
            Free delivery on orders over $50 • Same-day delivery available
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;