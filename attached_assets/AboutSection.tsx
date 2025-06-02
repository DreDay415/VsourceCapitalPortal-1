export default function AboutSection() {
  return (
    <section id="about" className="py-12 md:py-16 bg-neutral-100">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10 reveal">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4 font-montserrat">Formation Capital: Your Partner in Wealth Creation</h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mb-6 rounded-full"></div>
          <p className="text-neutral-700 text-lg">Formation capital is an intermediary and finder, connecting corporations and individuals with tailored financial solutions. </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center reveal">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Formation Capital team meeting" 
              className="rounded-xl shadow-lg w-full h-auto" 
            />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-neutral-800 mb-4 font-montserrat">Our Mission</h3>
            <p className="text-neutral-700 mb-6">
              Our mission is to empower clients to maximize their financial potential through innovative, secure, and transparent investment opportunities. Whether you're leveraging cash, precious metals, or bank instruments, we provide the expertise and access needed to achieve your financial goals.
            </p>
            <h3 className="text-2xl font-bold text-neutral-800 mb-4 font-montserrat">What Sets Us Apart</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1 bg-primary-600 p-1.5 rounded-full text-white">
                  <i className="fas fa-check text-xs"></i>
                </div>
                <div className="ml-3">
                  <p className="text-neutral-700"><span className="font-semibold">Global Network</span> - Access to top-tier banks worldwide</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1 bg-primary-600 p-1.5 rounded-full text-white">
                  <i className="fas fa-check text-xs"></i>
                </div>
                <div className="ml-3">
                  <p className="text-neutral-700"><span className="font-semibold">Exceptional Returns</span> - Innovative asset monetization strategies</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1 bg-primary-600 p-1.5 rounded-full text-white">
                  <i className="fas fa-check text-xs"></i>
                </div>
                <div className="ml-3">
                  <p className="text-neutral-700"><span className="font-semibold">Security</span> - Your assets remain secure while generating returns</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1 bg-primary-600 p-1.5 rounded-full text-white">
                  <i className="fas fa-check text-xs"></i>
                </div>
                <div className="ml-3">
                  <p className="text-neutral-700"><span className="font-semibold">Expert Leadership</span> - Led by experienced financial professionals</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
