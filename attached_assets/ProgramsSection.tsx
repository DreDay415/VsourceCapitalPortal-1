export default function ProgramsSection() {
  return (
    <section id="programs" className="py-12 md:py-16 bg-gradient-primary text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10 reveal">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-montserrat">Small Cap & PING Trade Programs</h2>
          <div className="w-20 h-1 bg-white mx-auto mb-6 rounded-full"></div>
          <p className="text-lg">Exclusive programs for corporations and individuals with cash assets ranging from $1M to $5B (USD or EUR).</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center reveal">
          <div className="order-2 md:order-1">
            <h3 className="text-2xl font-bold mb-6 font-montserrat">Program Highlights</h3>
            <div className="space-y-5">
              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <i className="fas fa-chart-line text-primary-600"></i>
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-xl mb-2">Daily Net ROI</h4>
                  <p>Up to 100% of your investment per day for 10 banking days.</p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <i className="fas fa-dollar-sign text-primary-600"></i>
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-xl mb-2">Investment Range</h4>
                  <p>Minimum: $5.3M; Maximum: $5B.</p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <i className="fas fa-university text-primary-600"></i>
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-xl mb-2">Eligible Banks</h4>
                  <p>Top 100 international banks in Europe, USA, Canada, Singapore, and select regions.</p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <i className="fas fa-calendar-alt text-primary-600"></i>
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-xl mb-2">Program Term</h4>
                  <p>10 banking days, with options for rolls and extensions.</p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <i className="fas fa-shield-alt text-primary-600"></i>
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-xl mb-2">Security</h4>
                  <p>Funds stay in your account, with no compounding or holds.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <a href="#contact" className="btn-secondary text-neutral-900 font-semibold py-3 px-6 rounded-lg inline-block shadow-lg">
                Inquire About Programs
              </a>
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <div className="bg-white bg-opacity-10 p-6 md:p-8 rounded-xl backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-6 font-montserrat">How It Works</h3>
              <div className="space-y-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-white text-primary-600 rounded-full flex items-center justify-center font-bold">1</div>
                  </div>
                  <div className="ml-4">
                    <p>Submit your compliance package, including KYC, a current bank statement, and a BCL or RWA letter signed by two bank officers.</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-white text-primary-600 rounded-full flex items-center justify-center font-bold">2</div>
                  </div>
                  <div className="ml-4">
                    <p>Due diligence is completed within 48 hours.</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-white text-primary-600 rounded-full flex items-center justify-center font-bold">3</div>
                  </div>
                  <div className="ml-4">
                    <p>Upon approval, sign the Trade Contract.</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-white text-primary-600 rounded-full flex items-center justify-center font-bold">4</div>
                  </div>
                  <div className="ml-4">
                    <p>Trading begins within 1-2 banking days, with daily payouts starting shortly after.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-white bg-opacity-20 rounded-lg">
                <p className="text-center italic">
                  "Our PING trade programs are designed for simplicity and security. Your funds never leave your account, and daily returns are paid directly to your nominated account."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
