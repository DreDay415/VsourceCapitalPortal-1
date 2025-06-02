export default function Footer() {
  return (
    <footer className="bg-gradient-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="mr-3 text-3xl text-secondary-500">
                <i className="fas fa-chart-line"></i>
              </div>
              <div>
                <h2 className="text-xl font-bold font-montserrat">Formation Capital</h2>
                <p className="text-xs text-neutral-400">Your Partner in Wealth Creation</p>
              </div>
            </div>
            <p className="text-neutral-400 mb-6">Located in Los Angeles Formation Capital specializes in connecting corporations and individuals with tailored financial solutions, including private placement programs and asset monetization strategies.</p>
            
            <div className="mb-6">
              <a 
                href="mailto:rkgray7@gmail.com" 
                className="bg-secondary-500 hover:bg-secondary-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1 inline-block"
              >
                Contact Us Today
              </a>
            </div>
            
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-colors">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4 font-montserrat">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-neutral-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="text-neutral-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="text-neutral-400 hover:text-white transition-colors">Our Services</a></li>
              <li><a href="#programs" className="text-neutral-400 hover:text-white transition-colors">Trade Programs</a></li>
              <li><a href="#contact" className="text-neutral-400 hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4 font-montserrat">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex">
                <i className="fas fa-map-marker-alt mt-1 mr-3 text-secondary-500"></i>
                <span className="text-neutral-400">13924 Panay Way 402<br />Marina Del Rey, CA 90292</span>
              </li>
              <li className="flex">
                <i className="fas fa-phone-alt mt-1 mr-3 text-secondary-500"></i>
                <span className="text-neutral-400">(516) 474-0412</span>
              </li>
              <li className="flex">
                <i className="fas fa-envelope mt-1 mr-3 text-secondary-500"></i>
                <span className="text-neutral-400"><a href="mailto:rkgray7@gmail.com" className="hover:text-white transition-colors">rkgray7@gmail.com</a></span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white border-opacity-10 mt-8 pt-8 text-center">
          <p className="text-neutral-400 text-sm">
            &copy; {new Date().getFullYear()} Formation Capital. All rights reserved. | <a href="#" className="hover:text-white transition-colors">Privacy Policy</a> | <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
