import { Card, CardContent } from "@/components/ui/card";
import { Trophy, TrendingUp, Shield } from "lucide-react";

export default function Portfolio() {
  const performanceMetrics = [
    { label: "5-Year Annualized Return", value: "12.8%", percentage: 85 },
    { label: "Risk-Adjusted Returns (Sharpe Ratio)", value: "1.45", percentage: 72 },
    { label: "Client Retention Rate", value: "96%", percentage: 96 },
  ];

  const achievements = [
    {
      icon: Trophy,
      title: "Award Recognition",
      description: "Top Investment Manager 2023 by Wealth Management Magazine",
      value: "★★★★★",
      className: "investment-gradient text-white",
    },
    {
      icon: TrendingUp,
      title: "Consistent Growth",
      description: "Average annual portfolio growth exceeding market benchmarks",
      value: "+15.2%",
      className: "bg-white shadow-lg",
    },
    {
      icon: Shield,
      title: "Risk Management",
      description: "Superior downside protection during market volatility",
      value: "-8.5%",
      subtext: "vs. -18% market decline",
      className: "bg-white shadow-lg",
    },
  ];

  return (
    <section id="portfolio" className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Portfolio Performance
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Consistent results through disciplined investment strategies and comprehensive market analysis.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Investment portfolio performance charts" 
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Proven Track Record</h3>
            <p className="text-lg text-gray-600 mb-8">
              Our investment strategies have consistently outperformed market benchmarks while maintaining controlled risk profiles. We focus on long-term value creation through careful asset selection and strategic allocation.
            </p>
            
            <div className="space-y-6">
              {performanceMetrics.map((metric, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600 font-medium">{metric.label}</span>
                    <span className="text-2xl font-bold text-yellow-500">{metric.value}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-yellow-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${metric.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            const isGradient = achievement.className.includes('gradient');
            
            return (
              <Card key={index} className={`investment-card-hover border-0 ${achievement.className}`}>
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${
                    isGradient ? 'bg-white/20' : 'bg-blue-100'
                  }`}>
                    <IconComponent className={`h-8 w-8 ${
                      isGradient ? 'text-white' : 'text-blue-600'
                    }`} />
                  </div>
                  <h4 className={`text-2xl font-bold mb-4 ${
                    isGradient ? 'text-white' : 'text-gray-900'
                  }`}>
                    {achievement.title}
                  </h4>
                  <p className={`mb-4 ${
                    isGradient ? 'text-white/90' : 'text-gray-600'
                  }`}>
                    {achievement.description}
                  </p>
                  <div className={`text-3xl font-bold ${
                    isGradient ? 'text-white' : 'text-yellow-500'
                  }`}>
                    {achievement.value}
                  </div>
                  {achievement.subtext && (
                    <div className="text-sm text-gray-400 mt-1">
                      {achievement.subtext}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
