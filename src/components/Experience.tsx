import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, Calendar, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "BTG Pactual",
      position: "Associate Director",
      period: "Jun 2026 – Present",
      location: "São Paulo, Brazil · Hybrid",
      description: "Responsible for business and technology initiatives within BTG Pactual’s Commodities business, supporting domestic and international trading in corn, soybeans, sugar, and cotton. Redesigned key stages of client and counterparty onboarding, reducing turnaround time by approximately 30%. Currently leading initiatives to manage primary costs, covering purchase contracts with counterparties and farms, payment controls, and integration with BTG Pactual’s internal SAP systems.",
      technologies: ["C#", ".NET", "Angular", "AWS", "PostgreSQL", "SQL Server", "IaC", "SAP"]
    },
    {
      company: "Mottu",
      position: "Senior Software Engineer",
      period: "Sep 2024 – May 2026",
      location: "São Paulo, Brazil · Hybrid",
      description: "Developed backend services for the Warehouse Inventory team to support stock control and cross-platform financial data integration. Resolved a R$1 million stock balance discrepancy by identifying and fixing data inconsistencies across integrated financial systems. Led the modernization of inventory control, implementing a ledger-based architecture for fine-grained stock tracking and improved auditability. Built distributed services using .NET, RabbitMQ, Redis, PostgreSQL, and MongoDB.",
      technologies: [".NET", "C#", "RabbitMQ", "Redis", "PostgreSQL", "MongoDB"]
    },
    {
      company: "XP Inc.",
      position: "Software Engineer",
      period: "Jul 2023 – Aug 2024",
      location: "São Paulo, Brazil · Remote",
      description: "Developed .NET microservices for financial products following Clean Architecture and SOLID principles. Implemented caching strategies with Redis to optimize performance for high-frequency queries and integrated systems through asynchronous messaging with Apache Kafka. Used MongoDB for services requiring schema flexibility and high availability. Configured and maintained CI/CD pipelines using Terraform, contributing to faster and safer delivery cycles.",
      technologies: [".NET", "MongoDB", "Kafka", "C#", "Azure DevOps", "Redis", "Terraform"]
    },
    {
      company: "Itaú Unibanco",
      position: "Junior Software Engineer",
      period: "Jan 2021 – Jul 2023",
      location: "Remote",
      description: "Maintained and enhanced critical banking systems built on the .NET Framework. Optimized Oracle and SQL Server queries and adjusted batch routines to reduce processing time. Developed and maintained AWS Lambda functions, EC2 instances, and RDS databases as part of the bank’s gradual infrastructure modernization. Managed access and permissions through AWS IAM, monitored system health, and resolved production incidents.",
      technologies: [".NET", "C#", "VB.NET", "WCF", "Oracle DB", "SQL Server", "AWS", "Python"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Professional Experience
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From banking and warehouse inventory to agricultural commodities trading.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card border-0 shadow-elegant hover:shadow-hover transition-all duration-300"
            >
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="mb-4 md:mb-0">
                    <h3 className="text-2xl font-semibold text-foreground mb-2">
                      {exp.position}
                    </h3>
                    <div className="flex items-center gap-2 text-primary mb-2">
                      <Building className="w-5 h-5" />
                      <span className="font-medium text-lg">{exp.company}</span>
                    </div>
                  </div>
                  <div className="flex flex-col md:items-end gap-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {exp.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant="secondary"
                      className="bg-primary/10 text-primary border-0 hover:bg-primary/20 transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;