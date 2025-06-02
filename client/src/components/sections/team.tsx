import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Mail } from "lucide-react";

export default function Team() {
  const teamMembers = [
    {
      name: "Michael Chen",
      title: "Chief Executive Officer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
      bio: "20+ years in investment management with expertise in portfolio optimization and risk management. Former Managing Director at Goldman Sachs.",
    },
    {
      name: "Sarah Williams",
      title: "Chief Investment Officer",
      image: "https://images.unsplash.com/photo-1494790108755-2616b812b833?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
      bio: "Expert in alternative investments and quantitative analysis. PhD in Finance from Wharton School. Previously at BlackRock.",
    },
    {
      name: "David Rodriguez",
      title: "Chief Financial Officer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
      bio: "Seasoned finance executive with expertise in risk management and regulatory compliance. CPA and CFA charterholder.",
    },
    {
      name: "Emily Johnson",
      title: "Head of Client Relations",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
      bio: "Dedicated to providing exceptional client service and building long-term relationships. 15+ years in wealth management.",
    },
    {
      name: "James Thompson",
      title: "Senior Portfolio Manager",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
      bio: "Specialist in equity markets and growth strategies. MBA from Columbia Business School. Former analyst at JP Morgan.",
    },
    {
      name: "Lisa Park",
      title: "Research Director",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
      bio: "Leading our investment research team with deep expertise in market analysis and economic forecasting. PhD in Economics.",
    },
  ];

  return (
    <section id="team" className="section-padding bg-gray-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Leadership Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the experienced professionals who guide our investment strategies and client relationships.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} className="investment-card-hover bg-white shadow-lg border-0">
              <CardContent className="p-8 text-center">
                <img 
                  src={member.image}
                  alt={`${member.name}, ${member.title}`}
                  className="w-32 h-32 rounded-full mx-auto mb-6 object-cover shadow-lg"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-4">{member.title}</p>
                <p className="text-gray-600 text-sm mb-6">{member.bio}</p>
                <div className="flex justify-center space-x-4">
                  <button className="text-gray-400 hover:text-blue-600 transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </button>
                  <button className="text-gray-400 hover:text-blue-600 transition-colors">
                    <Mail className="h-5 w-5" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
