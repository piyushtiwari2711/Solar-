import React from 'react';
import { useForm } from 'react-hook-form';
import Button from '../ui/Button';

const Contact = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert("Thanks for your interest! We will contact you shortly.");
  };

  return (
    <section id="contact" className="py-20 bg-primary relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-secondary/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-accent/10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-secondary font-semibold tracking-wide uppercase mb-2">Get Started</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Power Your Future?
            </h3>
            <p className="text-gray-300 text-lg mb-8">
              Schedule a free consultation or request a demo of our design software. 
              Our team of experts is ready to help you find the perfect solar solution.
            </p>
            
            <div className="space-y-6 text-gray-300">
                <p>
                    <strong>Residential:</strong> Save money and gain energy independence.
                </p>
                <p>
                    <strong>Commercial:</strong> Reduce operating costs and meet sustainability goals.
                </p>
                <p>
                    <strong>Partners:</strong> Use our AI tools to grow your solar business.
                </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <h4 className="text-2xl font-bold text-gray-900 mb-6">Request a Quote / Demo</h4>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    {...register("name", { required: true })}
                    type="text" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                  />
                  {errors.name && <span className="text-red-500 text-xs">This field is required</span>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    {...register("phone", { required: true })}
                    type="tel" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                    placeholder="(555) 123-4567"
                  />
                  {errors.phone && <span className="text-red-500 text-xs">This field is required</span>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input 
                  {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                  type="email" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                  placeholder="john@example.com"
                />
                {errors.email && <span className="text-red-500 text-xs">Please enter a valid email</span>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input 
                    {...register("city", { required: true })}
                    type="text" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                    placeholder="New York"
                  />
                  {errors.city && <span className="text-red-500 text-xs">This field is required</span>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Project Type</label>
                  <select 
                    {...register("type", { required: true })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select Type</option>
                    <option value="residential">Residential Installation</option>
                    <option value="commercial">Commercial Installation</option>
                    <option value="software">Software Demo</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.type && <span className="text-red-500 text-xs">This field is required</span>}
                </div>
              </div>

              <Button type="submit" variant="primary" className="w-full py-3 text-lg">
                Submit Request
              </Button>
              <p className="text-xs text-gray-500 text-center mt-4">
                By submitting this form, you agree to our Privacy Policy and consent to be contacted.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
