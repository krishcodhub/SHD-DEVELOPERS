import { PageHeader } from "@/components/PageHeader";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Ruler, FileText, IndianRupee, Box, HardHat, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "planning",
      title: "Residential Floor Planning",
      desc: "Efficient and practical floor plans designed for daily usability, ventilation, natural light and future needs.",
      icon: <Ruler className="w-10 h-10 text-primary" />,
      details: ["Vastu-compliant layouts", "Space optimization", "Ventilation planning", "Future expansion planning"]
    },
    {
      id: "drawings",
      title: "Working Drawings",
      desc: "Clear and execution-ready drawings that help contractors and site teams work without confusion.",
      icon: <FileText className="w-10 h-10 text-secondary" />,
      details: ["Structural details", "Electrical layouts", "Plumbing diagrams", "Door/Window schedules"]
    },
    {
      id: "estimation",
      title: "Cost Estimation",
      desc: "Transparent estimates to help clients plan construction budgets and avoid unexpected expenses.",
      icon: <IndianRupee className="w-10 h-10 text-orange-500" />,
      details: ["Material quantity takeoff", "Labor cost analysis", "Budget planning", "Cost optimization"]
    },
    {
      id: "3d",
      title: "3D Visualization",
      desc: "Exterior and interior 3D views to help clients visualize the project before execution.",
      icon: <Box className="w-10 h-10 text-blue-500" />,
      details: ["Photorealistic renders", "Exterior elevations", "Interior walkthroughs", "Material selection"]
    },
    {
      id: "coordination",
      title: "Construction Coordination",
      desc: "Guidance and coordination support during construction to ensure drawings are followed correctly.",
      icon: <HardHat className="w-10 h-10 text-slate-700" />,
      details: ["Site visits", "Contractor briefing", "Quality checks", "Timeline management"]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <PageHeader 
        title="Our Services" 
        subtitle="End-to-end residential planning solutions designed for clarity and cost control." 
      />

      <div className="container-width py-20">
        <div className="space-y-12">
          {services.map((service, idx) => (
            <div 
              key={service.id} 
              className={`bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-border flex flex-col md:flex-row gap-8 md:gap-12 items-start ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="bg-slate-50 p-6 rounded-2xl shrink-0">
                {service.icon}
              </div>
              
              <div className="flex-1 space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900">{service.title}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">{service.desc}</p>
                
                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  {service.details.map((detail, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-700 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                      {detail}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-block bg-white p-8 rounded-3xl shadow-lg border border-primary/10 max-w-3xl">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Not sure what you need?</h3>
            <p className="text-muted-foreground mb-8">
              We offer a free first consultation to discuss your requirements and suggest the best path forward.
            </p>
            <Link href="/contact">
              <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white font-semibold">
                Start With a Free Consultation <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
