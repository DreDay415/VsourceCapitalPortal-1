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
      title: "Global Network",
      description: "Access to top-tier banks worldwide for exclusive private placement programs and asset monetization.",
    },
    {
      icon: TrendingUp,
      title: "Exceptional Returns",
      description: "Innovative asset monetization strategies delivering superior returns through secure trade platforms.",
    },
    {
      icon: Users,
      title: "Security",
      description: "Your assets remain secure while generating returns through our non-invasive investment strategies.",
    },
  ];

  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            vsource1capital: Your Partner in Wealth Creation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            vsource1capital is an intermediary and finder, connecting corporations and individuals with tailored financial solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Financial charts and analysis" 
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>
          <div className="text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our mission is to empower clients to maximize their financial potential through innovative, secure, and transparent investment opportunities. Whether you're leveraging cash, precious metals, or bank instruments, we provide the expertise and access needed to achieve your financial goals.
            </p>
            <h4 className="text-2xl font-bold text-gray-900 mb-6">What Sets Us Apart</h4>
            <div className="space-y-6 max-w-lg mx-auto">
              <div className="flex items-start space-x-4">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900 text-lg">Global Network</div>
                  <div className="text-gray-600">Access to top-tier banks worldwide</div>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900 text-lg">Exceptional Returns</div>
                  <div className="text-gray-600">Innovative asset monetization strategies</div>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900 text-lg">Security</div>
                  <div className="text-gray-600">Your assets remain secure while generating returns</div>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900 text-lg">Expert Leadership</div>
                  <div className="text-gray-600">Led by experienced financial professionals</div>
                </div>
              </div>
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
