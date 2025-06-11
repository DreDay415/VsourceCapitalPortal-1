import { Button } from "@/components/ui/button";
import { ChevronDown, TrendingUp, Shield, Users } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-2xl opacity-25 animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-2000"></div>

        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full opacity-60 animate-ping"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-yellow-400 rounded-full opacity-80 animate-ping delay-700"></div>
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-blue-300 rounded-full opacity-70 animate-ping delay-1400"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-6xl mx-auto px-4">
        <div className="mb-8 animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-white/20">
            <TrendingUp className="h-5 w-5 text-yellow-400" />
            <span className="text-sm font-medium">Trusted by 500+ Investors Worldwide</span>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight animate-fade-in-up delay-200">
          <span className="block mb-2">Premier Investment</span>
          <span className="block bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-600 bg-clip-text text-transparent">
            Management
          </span>
        </h1>

        <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto text-gray-200 leading-relaxed animate-fade-in-up delay-400">
          Sophisticated portfolio management and financial consulting for high-net-worth individuals and institutions seeking exceptional returns
        </p>

        {/* Key metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 animate-fade-in-up delay-600">
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-400 mb-2">$2.5B+</div>
            <div className="text-gray-300">Assets Under Management</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-400 mb-2">15+</div>
            <div className="text-gray-300">Years of Excellence</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-400 mb-2">98%</div>
            <div className="text-gray-300">Client Satisfaction</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up delay-800">
          <Button size="lg" className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-semibold px-10 py-4 text-lg shadow-2xl transform hover:scale-105 transition-all duration-300">
            <Users className="mr-2 h-5 w-5" />
            Start Your Journey
          </Button>
          <Button size="lg" variant="outline" className="border-2 border-white/30 text-black bg-white/90 hover:bg-white hover:text-black px-10 py-4 text-lg backdrop-blur-sm transform hover:scale-105 transition-all duration-300">
            <Shield className="mr-2 h-5 w-5" />
            Contact Us
          </Button>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-sm opacity-80">Scroll to explore</span>
          <ChevronDown className="h-6 w-6" />
        </div>
      </div>
    </section>
  );
}