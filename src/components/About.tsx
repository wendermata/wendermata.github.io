import { Card, CardContent } from "@/components/ui/card";
import { Code, Layers, Users, Zap } from "lucide-react";
import profilePicture from "@/assets/profile.png";

const About = () => {
  const skills = [
    {
      icon: <Code className="w-8 h-8 text-primary" />,
      title: "Backend Development",
      description: "Backend services and APIs built with C# and .NET."
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Distributed Systems",
      description: "Event-driven microservices that communicate through Kafka and RabbitMQ."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Technical Leadership",
      description: "Joint architecture decisions with product and engineering teams."
    },
    {
      icon: <Layers className="w-8 h-8 text-primary" />,
      title: "Domain-Driven Design",
      description: "Domain models that express business rules in the language of domain experts."
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Professional Profile
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Software engineer and technical lead with 8+ years of experience building backend systems for financial services and logistics.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card border-0 shadow-elegant hover:shadow-hover transition-all duration-300 hover:scale-105"
            >
              <CardContent className="p-8 text-center">
                <div className="mb-4 flex justify-center">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {skill.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {skill.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 max-w-5xl mx-auto">
          <Card className="bg-gradient-card border-0 shadow-elegant">
            <CardContent className="p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                {/* Photo - Replace src with your photo */}
                <div className="flex justify-center lg:col-span-1">
                  <div className="relative">
                    <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-primary/30 shadow-elegant">
                      <img src={profilePicture} alt="Profile" />

                      <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <span className="text-6xl text-primary/50">👤</span>
                      </div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
                      <Code className="w-6 h-6 text-primary-foreground" />
                    </div>
                  </div>
                </div>
                
                <div className="lg:col-span-2">
                  <h3 className="text-2xl font-semibold text-foreground mb-6">
                    Engineering Background
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Experience ranges from maintaining legacy .NET Framework applications to designing microservices and event-driven architectures. Financial systems have covered treasury operations, asset liquidity management, mortgage lending, home equity loans and accounting integrations with ERP systems.
                  </p>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Logistics projects involved warehouse and transportation management systems (WMS and TMS). Current work at BTG Pactual focuses on agricultural commodities trading, from purchase contracts to payment controls.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-primary/10 p-4 rounded-lg">
                      <h4 className="font-semibold text-primary mb-2">Backend</h4>
                      <p className="text-sm text-muted-foreground">.NET (C# & VB.NET), C, Python</p>
                    </div>
                    <div className="bg-accent/10 p-4 rounded-lg">
                      <h4 className="font-semibold text-accent mb-2">Database</h4>
                      <p className="text-sm text-muted-foreground"> PostgreSQL, MongoDB, Oracle, SQL Server</p>
                    </div>
                    <div className="bg-violet-500/10 p-4 rounded-lg">
                      <h4 className="font-semibold text-violet-500 mb-2">DevOps</h4>
                      <p className="text-sm text-muted-foreground">Docker, AWS, Azure, CI/CD, Git, GitHub Actions, Terraform</p>
                    </div>
                    <div className="bg-teal-500/10 p-4 rounded-lg">
                      <h4 className="font-semibold text-teal-500 mb-2">Messaging & Caching</h4>
                      <p className="text-sm text-muted-foreground">RabbitMQ, Kafka, Redis</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;