import React from 'react';
import { TrendingUp, ShieldCheck, Zap, Leaf } from 'lucide-react';

const Features = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Maximize ROI",
      description: "Achieve break-even in 5-7 years and generate free electricity for decades."
    },
    {
      icon: ShieldCheck,
      title: "Energy Stability",
      description: "Protect yourself from rising utility rates and grid outages with battery backup."
    },
    {
      icon: Zap,
      title: "Smart Design",
      description: "Our AI optimizes panel placement for maximum energy production year-round."
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Reduce your carbon footprint and contribute to a cleaner, greener planet."
    }
  ];

  return (
    <section className="py-20 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-secondary font-semibold tracking-wide uppercase mb-2">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Maximize Savings with <br />
              <span className="text-secondary">Tailored Solar Design</span>
            </h3>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              We don't just install solar panels; we engineer energy solutions. 
              Using advanced satellite imagery and 3D modeling, we design a system 
              that fits your roof perfectly and produces the most power possible.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <benefit.icon className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{benefit.title}</h4>
                    <p className="text-sm text-gray-400">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
             {/* Abstract visual representation */}
             <div className="bg-gradient-to-tr from-secondary/20 to-accent/20 rounded-2xl p-8 border border-white/10 backdrop-blur-sm">
                <div className="space-y-6">
                    <div className="flex justify-between items-center border-b border-white/10 pb-4">
                        <span className="text-gray-300">Annual Savings</span>
                        <span className="text-2xl font-bold text-secondary">$2,400+</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/10 pb-4">
                        <span className="text-gray-300">Lifetime Savings</span>
                        <span className="text-2xl font-bold text-secondary">$65,000+</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/10 pb-4">
                        <span className="text-gray-300">CO2 Offset</span>
                        <span className="text-2xl font-bold text-secondary">150 Tons</span>
                    </div>
                    <div className="pt-2">
                        <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                            <div className="bg-secondary h-full w-[85%]"></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-400 mt-2">
                            <span>Grid Dependency</span>
                            <span>15%</span>
                        </div>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
