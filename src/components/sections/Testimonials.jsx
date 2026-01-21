import React from 'react';
import { Star } from 'lucide-react';

const TestimonialCard = ({ quote, author, role, rating }) => (
  <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
    <div className="flex gap-1 text-yellow-400 mb-4">
      {[...Array(rating)].map((_, i) => (
        <Star key={i} className="h-5 w-5 fill-current" />
      ))}
    </div>
    <p className="text-gray-600 mb-6 italic">"{quote}"</p>
    <div>
      <h4 className="font-bold text-gray-900">{author}</h4>
      <p className="text-sm text-gray-500">{role}</p>
    </div>
  </div>
);

const Testimonials = () => {
  const testimonials = [
    {
      quote: "The AI design process was incredible. I saw exactly how the panels would look and perform before spending a dime. Installation was smooth and fast.",
      author: "Sarah Jenkins",
      role: "Homeowner, California",
      rating: 5
    },
    {
      quote: "smepartner helped us transition our entire manufacturing facility to green energy. The ROI analysis was spot on.",
      author: "Michael Ross",
      role: "Operations Director, TechCorp",
      rating: 5
    },
    {
      quote: "Great customer service and very knowledgeable team. They handled all the permits and even helped with the tax credit paperwork.",
      author: "David Chen",
      role: "Homeowner, Texas",
      rating: 5
    }
  ];

  const partners = [
    "Tesla", "SunPower", "Enphase", "LG Energy", "Panasonic", "Canadian Solar"
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-secondary font-semibold tracking-wide uppercase mb-2">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
            Trusted by Thousands
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((t, index) => (
            <TestimonialCard key={index} {...t} />
          ))}
        </div>

        {/* Partners/Logos */}
        <div className="border-t border-gray-200 pt-12">
          <p className="text-center text-gray-500 mb-8 uppercase tracking-widest text-sm font-semibold">Our Technology Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Using text placeholders for logos as I don't have images, styled to look like logos */}
             {partners.map((partner, index) => (
               <span key={index} className="text-xl md:text-2xl font-bold text-gray-400 hover:text-primary cursor-default">
                 {partner}
               </span>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
