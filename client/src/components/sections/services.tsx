import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Briefcase, 
  PieChart, 
  Building, 
  Shield, 
  MessageSquare, 
  Globe,
  ArrowRight,
  Star
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <PieChart className="h-12 w-12 text-blue-600" />,
      title: "Portfolio Management",
      description: "Comprehensive portfolio optimization tailored to your risk profile and investment goals.",
      features: ["Custom allocation", "Performance tracking", "Regular rebalancing"],
      badge: "Most Popular"
    },
    {
      icon: <Briefcase className="h-12 w-12 text-blue-600" />,
      title: "Wealth Advisory",
      description: "Strategic wealth planning and management for ultra-high-net-worth individuals.",
      features: ["Estate planning", "Tax optimization", "Legacy management"],
      badge: null
    },
    {
      icon: <Building className="h-12 w-12 text-blue-600" />,
      title: "Institutional Services",
      description: "Specialized investment solutions for pension funds, endowments, and corporations.",
      features: ["Bulk trading", "Custom reporting", "Compliance support"],
      badge: null
    },
    {
      icon: <Shield className="h-12 w-12 text-blue-600" />,
      title: "Risk Management",
      description: "Advanced risk assessment and mitigation strategies to protect your investments.",
      features: ["Risk analysis", "Hedge strategies", "Crisis management"],
      badge: "Premium"
    },
    {
      icon: <Globe className="h-12 w-12 text-blue-600" />,
      title: "Global Markets",
      description: "Access to international markets and alternative investment opportunities.",
      features: ["International exposure", "Currency hedging", "Emerging markets"],
      badge: null
    },
    {
      icon: <MessageSquare className="h-12 w-12 text-blue-600" />,
      title: "Advisory Consulting",
      description: "Expert financial consultation and strategic planning for complex investment needs.",
      features: ["Strategic planning", "Market analysis", "Investment research"],
      badge: null
    }
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Star className="h-4 w-4" />
            <span>Award-Winning Services</span>
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive investment solutions designed to maximize returns while managing risk through innovative strategies and personalized service
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="group relative text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-0 shadow-lg overflow-hidden">
              {service.badge && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {service.badge}
                  </span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <CardHeader className="relative z-10">
                <div className="mb-6 flex justify-center">
                  <div className="p-4 bg-blue-50 rounded-2xl group-hover:bg-blue-100 transition-colors duration-300 group-hover:scale-110 transform transition-transform">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4 group-hover:text-blue-700 transition-colors">
                  {service.title}
                </h3>
              </CardHeader>

              <CardContent className="relative z-10 p-6 pt-0">
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-300">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Need a Custom Solution?</h3>
            <p className="text-gray-600 mb-6">Our team of experts can create tailored investment strategies to meet your unique requirements.</p>
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8">
              <MessageSquare className="mr-2 h-5 w-5" />
              Schedule Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}