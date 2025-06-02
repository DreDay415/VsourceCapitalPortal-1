import { Card, CardContent } from "@/components/ui/card";
import { Shield, TrendingUp, Users } from "lucide-react";

export default function About() {
  const stats = [
    { value: "$2.5B+", label: "Assets Under Management" },
    { value: "500+", label: "Satisfied Clients" },
    { value: "20+", label: "Years Experience" },
  ];

  const values = [
    {
      icon: Shield,
      title: "Security & Trust",
      description: "Your assets are protected with institutional-grade security measures and regulatory compliance.",
    },
    {
      icon: TrendingUp,
      title: "Performance Excellence",
      description: "Consistent outperformance through disciplined investment strategies and market expertise.",
    },
    {
      icon: Users,
      title: "Personalized Service",
      description: "Tailored investment solutions designed specifically for your financial goals and risk tolerance.",
    },
  ];

  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About vsource1capital
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Founded on the principles of excellence, integrity, and innovation, we have been transforming wealth management for over two decades.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Financial consulting team" 
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h3>
            <p className="text-lg text-gray-600 mb-6">
              To provide sophisticated investment solutions that preserve and grow our clients' wealth through disciplined research, strategic asset allocation, and personalized service.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              We believe in building long-term relationships based on trust, transparency, and exceptional performance. Our team of experienced professionals is dedicated to understanding your unique financial goals and creating customized strategies to achieve them.
            </p>
            <div className="flex flex-wrap gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-yellow-500">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <Card key={index} className="investment-card-hover bg-white shadow-lg border-0">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                    <IconComponent className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h4>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
