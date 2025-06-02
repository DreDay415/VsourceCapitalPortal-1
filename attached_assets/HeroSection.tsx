export default function HeroSection() {
  return (
    <section id="home" className="pt-20 pb-16 md:pt-24 md:pb-20 relative bg-gradient-primary text-white overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="md:w-2/3">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-montserrat leading-tight">
            Unlock Your Financial Potential
          </h1>
          <p className="text-lg md:text-xl mb-8 text-neutral-100 max-w-2xl">
            Formation Capital Group connects corporations and individuals with tailored financial solutions. 
            Maximize your assets' value with our exclusive private placement programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#services" className="btn-secondary text-neutral-900 font-semibold py-3 px-6 rounded-lg text-center shadow-lg">
              Explore Our Services
            </a>
            <a href="mailto:rkgray7@gmail.com" className="bg-white font-semibold py-3 px-6 rounded-lg text-center shadow-lg hover:bg-neutral-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-[#080000]">
              Contact Us
            </a>
          </div>
        </div>
      </div>
      {/* Corporate office building background */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Corporate office building" 
          className="object-cover w-full h-full" 
        />
      </div>
      {/* Wave Animation */}
      <div className="wave-container">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
            className="fill-neutral-100"
          ></path>
        </svg>
      </div>
    </section>
  );
}
