import { useState, useEffect } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Update header styling on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleNavLinkClick = () => {
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-white bg-opacity-95 transition-all duration-300 ${
      scrolled ? 'shadow-md py-2' : 'py-3'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <a href="#home" className="flex items-center">
            <div className="mr-3 text-3xl text-primary-600">
              <i className="fas fa-chart-line"></i>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-neutral-800 font-montserrat">Formation Capital Group</h1>
              <p className="text-xs text-neutral-600 hidden md:block">Your Partner in Wealth Creation</p>
            </div>
          </a>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-neutral-700 hover:text-primary-600 font-medium transition-colors duration-300">Home</a>
            <a href="#about" className="text-neutral-700 hover:text-primary-600 font-medium transition-colors duration-300">About</a>
            <a href="#services" className="text-neutral-700 hover:text-primary-600 font-medium transition-colors duration-300">Services</a>
            <a href="#programs" className="text-neutral-700 hover:text-primary-600 font-medium transition-colors duration-300">Programs</a>
            <a href="#historical-assets" className="text-neutral-700 hover:text-primary-600 font-medium transition-colors duration-300">Historical Assets</a>
            <a href="#contact" className="text-neutral-700 hover:text-primary-600 font-medium transition-colors duration-300">Contact</a>
          </nav>
          
          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMobileMenu}
            className="md:hidden text-neutral-700 focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            <i className="fas fa-bars text-2xl"></i>
          </button>
        </div>
        
        {/* Mobile Navigation */}
        <nav className={`md:hidden ${mobileMenuOpen ? 'block' : 'hidden'} pt-4 pb-2 border-t mt-3`}>
          <div className="flex flex-col space-y-3">
            <a 
              href="#home" 
              className="text-neutral-700 hover:text-primary-600 font-medium transition-colors duration-300"
              onClick={handleNavLinkClick}
            >
              Home
            </a>
            <a 
              href="#about" 
              className="text-neutral-700 hover:text-primary-600 font-medium transition-colors duration-300"
              onClick={handleNavLinkClick}
            >
              About
            </a>
            <a 
              href="#services" 
              className="text-neutral-700 hover:text-primary-600 font-medium transition-colors duration-300"
              onClick={handleNavLinkClick}
            >
              Services
            </a>
            <a 
              href="#programs" 
              className="text-neutral-700 hover:text-primary-600 font-medium transition-colors duration-300"
              onClick={handleNavLinkClick}
            >
              Programs
            </a>
            <a 
              href="#historical-assets" 
              className="text-neutral-700 hover:text-primary-600 font-medium transition-colors duration-300"
              onClick={handleNavLinkClick}
            >
              Historical Assets
            </a>
            <a 
              href="#contact" 
              className="text-neutral-700 hover:text-primary-600 font-medium transition-colors duration-300"
              onClick={handleNavLinkClick}
            >
              Contact
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
