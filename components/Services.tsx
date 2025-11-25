'use client';

import { Video, DollarSign, Users, Puzzle } from 'lucide-react';
import { useState } from 'react';

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const services = [
    {
      icon: Video,
      title: 'Interactive Product Demos',
      description: 'Engage prospects with immersive video showcases and interactive walkthroughs that highlight your product\'s key features.',
      stats: '3x Higher Conversion',
      gradient: 'from-blue-500/10 to-blue-600/5',
    },
    {
      icon: DollarSign,
      title: 'Multi-Tier Pricing Plans',
      description: 'Clear, transparent pricing structures with feature comparison tables that help customers choose the perfect plan.',
      stats: '40% Faster Decisions',
      gradient: 'from-gray-900/50 to-gray-800/30',
    },
    {
      icon: Users,
      title: 'Customer Testimonials',
      description: 'Build trust with authentic reviews, success metrics, and recognizable brand logos from satisfied clients.',
      stats: '85% Trust Increase',
      gradient: 'from-blue-600/10 to-gray-900/20',
    },
    {
      icon: Puzzle,
      title: 'Integration Partners',
      description: 'Seamless connections with your favorite tools through comprehensive API documentation and partner ecosystem.',
      stats: '200+ Integrations',
      gradient: 'from-gray-800/40 to-blue-500/10',
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to
            <span className="text-blue-600"> Convert Visitors</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful features designed to showcase your product and accelerate your sales cycle
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredIndex === index;
            
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative p-8 rounded-2xl border-2 transition-all duration-300 ${
                  isHovered 
                    ? 'border-blue-600 shadow-xl shadow-blue-500/10 -translate-y-1' 
                    : 'border-gray-200 shadow-lg'
                }`}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.gradient} opacity-50`} />
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`inline-flex p-3 rounded-xl mb-4 transition-all duration-300 ${
                    isHovered ? 'bg-blue-600 scale-110' : 'bg-gray-900'
                  }`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Stats Badge */}
                  <div className="absolute top-0 right-0">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold transition-colors duration-300 ${
                      isHovered ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {service.stats}
                    </span>
                  </div>

                  {/* Text */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* CTA */}
                  <a
                    href="#contact"
                    className={`inline-flex items-center text-sm font-semibold transition-colors duration-300 ${
                      isHovered ? 'text-blue-600' : 'text-gray-900'
                    }`}
                  >
                    Get Started
                    <svg 
                      className={`w-4 h-4 ml-2 transition-transform duration-300 ${
                        isHovered ? 'translate-x-1' : ''
                      }`} 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <a
            href="#pricing"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/30 hover:scale-105"
          >
            View Pricing Plans
          </a>
        </div>
      </div>
    </section>
  );
}
