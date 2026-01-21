import React from 'react';
import { Monitor, Home, PenTool, Wrench, DollarSign, Package } from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 group">
    <div className="w-14 h-14 bg-green-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-secondary transition-colors">
      <Icon className="h-8 w-8 text-secondary group-hover:text-white transition-colors" />
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">
      {description}
    </p>
    <a href="#" className="inline-block mt-4 text-secondary font-medium hover:text-green-700">
      Learn more &rarr;
    </a>
  </div>
);

const Services = () => {
  const services = [
    {
      icon: Monitor,
      title: "Solar Software & Design",
      description: "Advanced AI-powered design studio for precise solar planning, shade analysis, and proposal generation."
    },
    {
      icon: Home,
      title: "Custom Installations",
      description: "Tailored solar solutions for residential, commercial, and industrial properties with expert installation."
    },
    {
      icon: Package,
      title: "Solar Products & Kits",
      description: "High-efficiency panels, inverters, and battery storage systems from top-tier manufacturers."
    },
    {
      icon: Wrench,
      title: "O&M & Support",
      description: "Comprehensive operations and maintenance services to ensure your system performs at peak efficiency."
    },
    {
      icon: DollarSign,
      title: "Financing Options",
      description: "Flexible financing plans, leases, and PPAs to make switching to solar affordable and easy."
    },
    {
      icon: PenTool,
      title: "Project Management",
      description: "End-to-end project handling from permitting to interconnection and final inspection."
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-secondary font-semibold tracking-wide uppercase mb-2">What We Offer</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Solar Solutions
          </h3>
          <p className="text-lg text-gray-600">
            Combining cutting-edge software with expert service to deliver the best solar experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
