import React from 'react';

const ProjectCard = ({ image, title, location, specs }) => (
  <div className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer">
    <div className="aspect-w-16 aspect-h-12 h-64">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
      <h4 className="text-xl font-bold text-white mb-1">{title}</h4>
      <p className="text-secondary font-medium mb-2">{location}</p>
      <p className="text-gray-300 text-sm">{specs}</p>
    </div>
    {/* Always visible info for mobile/if hover is issue, but hover is requested style "modern". I'll add a small overlay at bottom always visible? No, clean look. */}
    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent md:hidden">
        <h4 className="text-white font-bold">{title}</h4>
    </div>
  </div>
);

const Projects = () => {
  const projects = [
    {
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Modern Residential Villa",
      location: "San Diego, CA",
      specs: "12.4 kW System • Tesla Powerwall"
    },
    {
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Commercial Warehouse",
      location: "Austin, TX",
      specs: "250 kW System • Commercial Inverters"
    },
    {
      image: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Suburban Family Home",
      location: "Phoenix, AZ",
      specs: "8.6 kW System • Microinverters"
    },
    {
      image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Industrial Complex",
      location: "Nevada",
      specs: "1.2 MW System • Ground Mount"
    },
    {
      image: "https://images.unsplash.com/photo-1566093097221-ac2335b09e70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Eco-Resort",
      location: "Florida Keys",
      specs: "45 kW System • Off-Grid Battery"
    },
    {
      image: "https://images.unsplash.com/photo-1594818379496-da1e345b0ded?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Community Center",
      location: "Portland, OR",
      specs: "20 kW System • Roof Mount"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-secondary font-semibold tracking-wide uppercase mb-2">Portfolio</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
              Recent Installations
            </h3>
          </div>
          <a href="#" className="hidden md:inline-flex items-center text-primary font-bold hover:text-secondary transition-colors mt-4 md:mt-0">
            View All Projects &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
            <a href="#" className="inline-flex items-center text-primary font-bold hover:text-secondary transition-colors">
                View All Projects &rarr;
            </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
