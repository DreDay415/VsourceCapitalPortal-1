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
      title: "Capital Advisory",
      description: "Our capital advisory services provide expert guidance to help you make informed decisions. We assist with asset monetization, investment structuring, and strategic planning, aligning solutions with your unique financial objectives.",
      features: ["Asset Monetization", "Investment Structuring", "Strategic Planning"],
      featured: true,
    },
    {
      icon: PieChart,
      title: "Capital Access",
      description: "We connect clients to exclusive investment opportunities, including private placement programs and trade platforms. Whether you're working with cash, bank instruments, or assets like gold bullion, we facilitate access to liquidity and high-yield programs.",
      features: ["Private Placement Programs", "Trade Platforms", "Liquidity Access"],
    },
    {
      icon: Building,
      title: "Direct Investment",
      description: "For clients seeking hands-on opportunities, our direct investment services offer access to secure, high-return trade programs. We specialize in non-invasive strategies that keep your assets under your control while delivering consistent returns.",
      features: ["Secure Trade Programs", "Asset Control", "Consistent Returns"],
    },
    {
      icon: Shield,
      title: "PING Trade Programs",
      description: "Exclusive programs for corporations and individuals with cash assets ranging from $1M to $5B (USD or EUR). Daily net ROI up to 100% of your investment per day for 10 banking days.",
      features: ["Daily ROI up to 100%", "10 Banking Days", "$1M-$5B Range"],
    },
    {
      icon: MessageSquare,
      title: "Private Placement Program",
      description: "Small Cap Private Placement Program facilitates the monetization of commodities and financial instruments through secure trade platform financing with top-tier banks.",
      features: ["50-120% Monthly ROI", "10-45 Days Completion", "Top-Tier Banks"],
    },
    {
      icon: Globe,
      title: "Historical Assets",
      description: "Connect holders of rare financial instruments such as Golden Eagles, Blue ZIM Bonds, and Yellow Dragons with qualified buyers in the global market.",
      features: ["Historic Bonds", "Global Market Access", "High-Value Deals"],
    },
  ];

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Asset Monetization and Trade Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            At vsource1capital, we offer a suite of services designed to unlock the value of your assets and drive financial growth.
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
