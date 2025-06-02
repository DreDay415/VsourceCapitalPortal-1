export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-12 md:py-16 bg-neutral-100">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-10 reveal">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4 font-montserrat">Private Placement Program</h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mb-6 rounded-full"></div>
          <p className="text-neutral-700 text-lg mb-6">The Small Cap Private Placement Program, also known as a Trade Program, facilitates the monetization of commodities and financial instruments through secure trade platform financing.</p>
        </div>
        
        {/* Program Overview */}
        <div className="max-w-5xl mx-auto mb-12 reveal">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-neutral-800 mb-6 font-montserrat text-center">Program Overview</h3>
            <div className="text-neutral-700">
              <p className="text-lg mb-8 leading-relaxed">
                Our Small Cap Private Placement Program offers a structured, compliance-driven approach to monetize high-value assets including <strong>gold bullion, diamonds, gemstones, mines, refineries, SBLCs, and MTNs</strong> through trade platform financing partnerships with top-tier banks such as <strong>HSBC and Barclays</strong>.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 mb-10">
                <div className="bg-gradient-primary p-8 rounded-lg text-white">
                  <h4 className="font-bold text-2xl mb-4 flex items-center">
                    <i className="fas fa-percentage mr-3"></i>
                    Exceptional Returns
                  </h4>
                  <p className="text-xl leading-relaxed">Generate returns of <strong>50% to 120% ROI per month</strong> through our secure trade platform network.</p>
                </div>
                
                <div className="bg-neutral-100 p-8 rounded-lg">
                  <h4 className="font-bold text-2xl mb-4 flex items-center text-neutral-800">
                    <i className="fas fa-clock mr-3 text-primary-600"></i>
                    Timeline Efficiency
                  </h4>
                  <p className="text-lg mb-2"><strong>Commodities:</strong> 10-14 days completion</p>
                  <p className="text-lg"><strong>Large Assets:</strong> 30-45 days completion</p>
                </div>
              </div>
              
              <h4 className="text-2xl font-bold text-neutral-800 mb-6 font-montserrat">How It Works</h4>
              
              <div className="space-y-6 mb-8">
                <p className="text-lg leading-relaxed">
                  The process begins with an <strong>introductory call</strong> to discuss your assets, followed by the issuance of a <strong>Letter of Intent (LOI)</strong>. Once accepted, you'll provide a <strong>Safe Keeping Receipt (SKR)</strong> and complete <strong>Know Your Customer (KYC)</strong> and <strong>Client Information Sheet (CIS)</strong> forms.
                </p>
                
                <p className="text-lg leading-relaxed">
                  Our compliance officer thoroughly reviews all documentation, including geological reports (such as 43-101 for mines) to verify asset authenticity. A purchase or trade contract is then drafted, and funds are raised via our trade platforms, held in secure escrow, and disbursed upon transaction completion.
                </p>
                
                <p className="text-lg leading-relaxed">
                  <strong>Proof of Funds (POF)</strong> or <strong>Earnest Money Deposits (EMD)</strong> may be arranged post-contract execution. Our program emphasizes strict adherence to compliance and banking protocols, ensuring secure monetization and fund dispersal to all parties involved.
                </p>
              </div>
              
              <div className="bg-secondary-100 p-8 rounded-lg border-l-4 border-secondary-500">
                <h4 className="font-bold text-xl text-neutral-800 mb-3">Economic Impact</h4>
                <p className="text-lg text-neutral-700 leading-relaxed">
                  This structured approach leverages high-value assets to generate liquidity, often used to stimulate economies through large-scale financial transactions, creating opportunities for sustainable economic growth.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 items-center reveal">
          <div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-neutral-800 mb-6 font-montserrat">Eligible Assets</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1 bg-primary-600 p-1.5 rounded-full text-white">
                    <i className="fas fa-coins text-xs"></i>
                  </div>
                  <div className="ml-3">
                    <p className="text-neutral-700 text-base"><span className="font-semibold">Precious Metals:</span> Gold, Silver, Platinum, Copper</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1 bg-primary-600 p-1.5 rounded-full text-white">
                    <i className="fas fa-gem text-xs"></i>
                  </div>
                  <div className="ml-3">
                    <p className="text-neutral-700 text-base"><span className="font-semibold">Gems:</span> Diamonds, Alexandrites, Sapphires, Rubies, Emeralds</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1 bg-primary-600 p-1.5 rounded-full text-white">
                    <i className="fas fa-industry text-xs"></i>
                  </div>
                  <div className="ml-3">
                    <p className="text-neutral-700 text-base"><span className="font-semibold">Industrial Assets:</span> Mines, refineries</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1 bg-primary-600 p-1.5 rounded-full text-white">
                    <i className="fas fa-file-contract text-xs"></i>
                  </div>
                  <div className="ml-3">
                    <p className="text-neutral-700 text-base"><span className="font-semibold">Financial Instruments:</span> SBLCs, MTNs</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1 bg-primary-600 p-1.5 rounded-full text-white">
                    <i className="fas fa-university text-xs"></i>
                  </div>
                  <div className="ml-3">
                    <p className="text-neutral-700 text-base"><span className="font-semibold">Banking Partners:</span> Top-tier banks like HSBC and Barclays</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-gradient-primary rounded-lg text-white text-center cursor-pointer transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-600/30">
                <h4 className="font-bold text-xl mb-2">Expected Returns</h4>
                <p className="text-lg">50% to 120% ROI per month</p>
              </div>
            </div>
          </div>
          
          <div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-neutral-800 mb-6 font-montserrat">Process Overview</h3>
              <div className="space-y-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold mb-2 text-lg">Initial Consultation</h4>
                    <p className="text-neutral-700 text-base leading-relaxed">Introductory call to discuss assets and issue Letter of Intent (LOI)</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold mb-2 text-lg">Documentation</h4>
                    <p className="text-neutral-700 text-base leading-relaxed">Provide Safe Keeping Receipt (SKR), complete KYC and CIS forms</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold mb-2 text-lg">Compliance Review</h4>
                    <p className="text-neutral-700 text-base leading-relaxed">Verification of geological reports (43-101) and asset authenticity</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">4</div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold mb-2 text-lg">Contract & Funding</h4>
                    <p className="text-neutral-700 text-base leading-relaxed">Trade contract drafted, funds raised via platforms and held in escrow</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">5</div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold mb-2 text-lg">Completion</h4>
                    <p className="text-neutral-700 text-base leading-relaxed">Secure fund dispersal upon transaction completion</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-6 bg-neutral-100 rounded-lg">
                <h4 className="font-semibold mb-3 text-neutral-800 text-lg">Timeline</h4>
                <p className="text-neutral-700 text-base leading-relaxed">
                  <span className="font-medium">Commodities:</span> 10-14 days<br />
                  <span className="font-medium">Large Assets:</span> 30-45 days
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto mt-12 reveal">
          <div className="bg-white rounded-xl shadow-lg p-8" id="historical-assets" style={{scrollMarginTop: '100px'}}>
            <h3 className="text-2xl font-bold text-neutral-800 mb-6 font-montserrat text-center">Historical Assets</h3>
            <div className="space-y-6 text-neutral-700">
              <p className="text-base leading-relaxed">
                Global financial institutions are actively reorganizing currencies and economies, driving renewed interest in historic assets.
              </p>
              <p className="text-base leading-relaxed">
                These rare financial instruments—such as <span className="font-semibold text-primary-600">Golden Eagles</span>, <span className="font-semibold text-primary-600">Golden Guns</span>, <span className="font-semibold text-primary-600">Blue ZIM Bonds</span>, <span className="font-semibold text-primary-600">1924 German Bond Boxes</span>, and <span className="font-semibold text-primary-600">Yellow Dragons</span> (also known as 1913 Chinese Railroad Bonds)—are now at the center of major transactions.
              </p>
              <p className="text-base leading-relaxed">
                Historic assets are valued in the billions, and their holders are uniquely positioned to realize significant returns. Our role is to connect these asset holders with qualified buyers, facilitating high-value deals in a rapidly evolving global market.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
