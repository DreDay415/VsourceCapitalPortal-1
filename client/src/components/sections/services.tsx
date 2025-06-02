import { Card, CardContent } from "@/components/ui/card";
import { 
  Briefcase, 
  PieChart, 
  Building, 
  Shield, 
  MessageSquare, 
  Globe 
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Briefcase,
      title: "Portfolio Management",
      description: "Customized investment portfolios designed to optimize returns while managing risk according to your specific objectives.",
      features: ["Asset Allocation", "Risk Management", "Performance Monitoring"],
      featured: true,
    },
    {
      icon: PieChart,
      title: "Wealth Planning",
      description: "Comprehensive financial planning services to help you achieve your long-term wealth objectives.",
      features: ["Estate Planning", "Tax Optimization", "Retirement Planning"],
    },
    {
      icon: Building,
      title: "Institutional Services",
      description: "Specialized investment solutions for institutions, foundations, and endowments.",
      features: ["Fund Management", "Advisory Services", "Custom Solutions"],
    },
    {
      icon: Shield,
      title: "Risk Management",
      description: "Advanced risk assessment and mitigation strategies to protect your investments during market volatility.",
      features: ["Risk Assessment", "Hedging Strategies", "Portfolio Protection"],
    },
    {
      icon: MessageSquare,
      title: "Financial Consulting",
      description: "Expert financial advice and strategic planning to help you make informed investment decisions.",
      features: ["Strategic Planning", "Market Analysis", "Investment Advisory"],
    },
    {
      icon: Globe,
      title: "Global Markets",
      description: "Access to international markets and alternative investments for diversified portfolio growth.",
      features: ["International Equity", "Currency Hedging", "Emerging Markets"],
    },
  ];

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Investment Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive investment solutions tailored to meet the diverse needs of our sophisticated clientele.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={index} 
                className={`investment-card-hover border-0 ${
                  service.featured 
                    ? 'investment-gradient text-white' 
                    : 'bg-white shadow-lg'
                }`}
              >
                <CardContent className="p-8">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${
                    service.featured 
                      ? 'bg-white/20' 
                      : 'bg-blue-100'
                  }`}>
                    <IconComponent className={`h-8 w-8 ${
                      service.featured ? 'text-white' : 'text-blue-600'
                    }`} />
                  </div>
                  <h3 className={`text-2xl font-bold mb-4 ${
                    service.featured ? 'text-white' : 'text-gray-900'
                  }`}>
                    {service.title}
                  </h3>
                  <p className={`mb-6 ${
                    service.featured ? 'text-white/90' : 'text-gray-600'
                  }`}>
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li 
                        key={featureIndex} 
                        className={`flex items-center text-sm ${
                          service.featured ? 'text-white/90' : 'text-gray-600'
                        }`}
                      >
                        <div className={`w-1.5 h-1.5 rounded-full mr-3 ${
                          service.featured ? 'bg-white' : 'bg-yellow-500'
                        }`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
