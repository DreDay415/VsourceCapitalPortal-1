import { Card, CardContent } from "@/components/ui/card";
import { Trophy, TrendingUp, Shield } from "lucide-react";

export default function Portfolio() {
  const performanceMetrics = [
    { label: "Daily Net ROI", value: "Up to 100%", percentage: 100 },
    { label: "Investment Range", value: "$5.3M - $5B", percentage: 85 },
    { label: "Program Term", value: "10 Banking Days", percentage: 90 },
  ];

  const achievements = [
    {
      icon: Trophy,
      title: "Eligible Banks",
      description: "Top 100 international banks in Europe, USA, Canada, Singapore, and select regions",
      value: "Top 100",
      className: "investment-gradient text-white",
    },
    {
      icon: TrendingUp,
      title: "Security",
      description: "Funds stay in your account, with no compounding or holds",
      value: "100% Secure",
      className: "bg-white shadow-lg",
    },
    {
      icon: Shield,
      title: "Due Diligence",
      description: "Compliance package review completed within 48 hours",
      value: "48 Hours",
      subtext: "Fast approval process",
      className: "bg-white shadow-lg",
    },
  ];

  return (
    <section id="portfolio" className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Small Cap & PING Trade Programs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Exclusive programs for corporations and individuals with cash assets ranging from $1M to $5B (USD or EUR).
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
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Program Highlights</h3>
            <p className="text-lg text-gray-600 mb-8">
              Our PING trade programs are designed for simplicity and security. Your funds never leave your account, and daily returns are paid directly to your nominated account. Trading begins within 1-2 banking days, with daily payouts starting shortly after.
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
