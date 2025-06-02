import { Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container-max px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">V1</span>
              </div>
              <span className="text-xl font-bold">vsource1capital</span>
            </div>
            <p className="text-white/80 mb-6">
              Located in Los Angeles vsource1capital specializes in connecting corporations and individuals with tailored financial solutions, including private placement programs and asset monetization strategies.
            </p>
            <div className="flex space-x-4">
              <button className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
                <Linkedin className="h-5 w-5" />
              </button>
              <button className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
                <Twitter className="h-5 w-5" />
              </button>
              <button className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
                <Facebook className="h-5 w-5" />
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3 text-white/80">
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="hover:text-white transition-colors"
                >
                  Capital Advisory
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="hover:text-white transition-colors"
                >
                  Capital Access
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="hover:text-white transition-colors"
                >
                  Direct Investment
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="hover:text-white transition-colors"
                >
                  PING Trade Programs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="hover:text-white transition-colors"
                >
                  Private Placement Program
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Company</h4>
            <ul className="space-y-3 text-white/80">
              <li>
                <button 
                  onClick={() => scrollToSection("about")}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("team")}
                  className="hover:text-white transition-colors"
                >
                  Leadership Team
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("portfolio")}
                  className="hover:text-white transition-colors"
                >
                  Performance
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors">
                  Careers
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors">
                  News & Insights
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact</h4>
            <ul className="space-y-3 text-white/80">
              <li className="flex items-start space-x-2">
                <span>13924 Panay Way 402</span>
              </li>
              <li className="flex items-start space-x-2">
                <span>Marina Del Rey, CA 90292</span>
              </li>
              <li className="flex items-start space-x-2">
                <span>(516) 474-0412</span>
              </li>
              <li className="flex items-start space-x-2">
                <span>rkgray7@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/60 text-sm">© 2024 vsource1capital. All rights reserved.</p>
            <div className="flex space-x-6 text-white/60 text-sm">
              <button className="hover:text-white transition-colors">Privacy Policy</button>
              <button className="hover:text-white transition-colors">Terms of Service</button>
              <button className="hover:text-white transition-colors">Compliance</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
