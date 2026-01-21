import React from 'react';
import { Phone, Map, PenTool, FileCheck, Hammer, Headphones } from 'lucide-react';

const ProcessStep = ({ icon: Icon, number, title, description }) => (
  <div className="relative flex flex-col items-center text-center p-4">
    <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mb-4 shadow-lg z-10 border-4 border-white">
      <Icon className="h-8 w-8" />
    </div>
    <div className="absolute top-12 left-1/2 w-full h-1 bg-gray-200 -z-0 hidden md:block" style={{ display: number === 6 ? 'none' : '' }}></div>
    <h4 className="text-lg font-bold text-gray-900 mb-2">{title}</h4>
    <p className="text-sm text-gray-600">{description}</p>
  </div>
);

const Process = () => {
  const steps = [
    {
      icon: Phone,
      title: "Contact",
      description: "Reach out for a free consultation."
    },
    {
      icon: Map,
      title: "Site Survey",
      description: "We analyze your roof and energy needs."
    },
    {
      icon: PenTool,
      title: "Custom Design",
      description: "Our AI creates the optimal system layout."
    },
    {
      icon: FileCheck,
      title: "Approvals",
      description: "We handle all permits and paperwork."
    },
    {
      icon: Hammer,
      title: "Installation",
      description: "Expert installation in 1-2 days."
    },
    {
      icon: Headphones,
      title: "Support",
      description: "24/7 monitoring and maintenance."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-secondary font-semibold tracking-wide uppercase mb-2">How It Works</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
            Your Journey to Solar Energy
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {steps.map((step, index) => (
            <ProcessStep 
              key={index} 
              number={index + 1} 
              {...step} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
