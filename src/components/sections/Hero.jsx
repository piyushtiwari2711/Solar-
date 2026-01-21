import React from 'react';
import Button from '../ui/Button';
import { Play } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative bg-primary overflow-hidden min-h-[90vh] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80" 
          alt="Solar Panels" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="lg:w-2/3">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Power Your World with <br />
            <span className="text-secondary">Intelligent Solar Solutions</span>
          </h1>
          
          <p className="text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl">
            From advanced AI design software to seamless installations and flexible financing. 
            We provide end-to-end solar services for homes and businesses.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="primary" size="lg">
              Get Started
            </Button>
            <Button variant="accent" size="lg">
              Free Site Assessment
            </Button>
            <Button variant="outline" size="lg" className="group">
              <Play className="h-5 w-5 mr-2 group-hover:text-secondary transition-colors" />
              Watch Demo
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-8 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary"></div>
              <span>10k+ Installations</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary"></div>
              <span>AI-Powered Design</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary"></div>
              <span>25-Year Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
