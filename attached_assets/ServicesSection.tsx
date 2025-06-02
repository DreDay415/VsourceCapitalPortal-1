export default function ServicesSection() {
  return (
    <section id="services" className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10 reveal">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4 font-montserrat">Asset Monetization and Trade Solutions</h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mb-6 rounded-full"></div>
          <p className="text-neutral-700 text-lg">At Formation Capital, we offer a suite of services designed to unlock the value of your assets and drive financial growth.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 reveal">
          {/* Card 1 */}
          <div className="service-card bg-neutral-100 rounded-xl shadow-md overflow-hidden transition-all duration-500">
            <div className="h-48 bg-primary-600 relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Capital Advisory Services" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-700 to-transparent opacity-70"></div>
              <div className="absolute bottom-4 left-4">
                <h3 className="text-white text-xl font-bold font-montserrat">Capital Advisory</h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-neutral-700 mb-6">
                Our capital advisory services provide expert guidance to help you make informed decisions. We assist with asset monetization, investment structuring, and strategic planning, aligning solutions with your unique financial objectives.
              </p>
              <a href="#contact" className="text-primary-600 font-semibold hover:text-primary-700 transition-colors flex items-center">
                Learn More
                <i className="fas fa-arrow-right ml-2 text-sm"></i>
              </a>
            </div>
          </div>
          
          {/* Card 2 */}
          <div className="service-card bg-neutral-100 rounded-xl shadow-md overflow-hidden transition-all duration-500">
            <div className="h-48 bg-primary-600 relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Capital Access Services" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-700 to-transparent opacity-70"></div>
              <div className="absolute bottom-4 left-4">
                <h3 className="text-white text-xl font-bold font-montserrat">Capital Access</h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-neutral-700 mb-6">
                We connect clients to exclusive investment opportunities, including private placement programs and trade platforms. Whether you're working with cash, bank instruments, or assets like gold bullion, we facilitate access to liquidity and high-yield programs.
              </p>
              <a href="#contact" className="text-primary-600 font-semibold hover:text-primary-700 transition-colors flex items-center">
                Learn More
                <i className="fas fa-arrow-right ml-2 text-sm"></i>
              </a>
            </div>
          </div>
          
          {/* Card 3 */}
          <div className="service-card bg-neutral-100 rounded-xl shadow-md overflow-hidden transition-all duration-500">
            <div className="h-48 bg-primary-600 relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Direct Investment Services" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-700 to-transparent opacity-70"></div>
              <div className="absolute bottom-4 left-4">
                <h3 className="text-white text-xl font-bold font-montserrat">Direct Investment</h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-neutral-700 mb-6">
                For clients seeking hands-on opportunities, our direct investment services offer access to secure, high-return trade programs. We specialize in non-invasive strategies that keep your assets under your control while delivering consistent returns.
              </p>
              <a href="#contact" className="text-primary-600 font-semibold hover:text-primary-700 transition-colors flex items-center">
                Learn More
                <i className="fas fa-arrow-right ml-2 text-sm"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
