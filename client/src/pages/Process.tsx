import { PageHeader } from "@/components/PageHeader";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowDown, MessageSquare, PenTool, RefreshCw, FileCheck, HardHat } from "lucide-react";

export default function Process() {
  const steps = [
    {
      title: "Site Visit & Discussion",
      desc: "Understanding plot conditions, client needs, budget, and lifestyle requirements.",
      icon: <MessageSquare className="w-6 h-6 text-white" />,
      color: "bg-primary"
    },
    {
      title: "Concept Planning",
      desc: "Initial layout development based on usability, vastu, ventilation, and feasibility.",
      icon: <PenTool className="w-6 h-6 text-white" />,
      color: "bg-secondary"
    },
    {
      title: "Design Revisions",
      desc: "Collaborative adjustments and refinements based on your feedback until you are satisfied.",
      icon: <RefreshCw className="w-6 h-6 text-white" />,
      color: "bg-blue-500"
    },
    {
      title: "Drawings & Estimation",
      desc: "Developing detailed working drawings and transparent cost planning for execution.",
      icon: <FileCheck className="w-6 h-6 text-white" />,
      color: "bg-orange-500"
    },
    {
      title: "Execution Support",
      desc: "Coordination and guidance during construction to ensure the plan is followed correctly.",
      icon: <HardHat className="w-6 h-6 text-white" />,
      color: "bg-slate-700"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <PageHeader 
        title="Our Process" 
        subtitle="A structured workflow designed to eliminate confusion and ensure successful project delivery." 
      />

      <div className="container-width py-20">
        <div className="max-w-3xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative pl-12 pb-12 last:pb-0">
              {/* Vertical Line */}
              {index !== steps.length - 1 && (
                <div className="absolute left-[23px] top-12 bottom-0 w-0.5 bg-slate-200" />
              )}
              
              {/* Icon Bubble */}
              <div className={`absolute left-0 top-0 w-12 h-12 rounded-full flex items-center justify-center shadow-lg z-10 ${step.color}`}>
                {step.icon}
              </div>
              
              {/* Content */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">Step 0{index + 1}</span>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-lg">{step.desc}</p>
              </div>
              
              {/* Arrow for flow visualization (mobile hidden usually, simplified here) */}
              {index !== steps.length - 1 && (
                 <div className="absolute left-[17px] bottom-0 text-slate-300">
                   <ArrowDown className="w-3 h-3" />
                 </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link href="/contact">
            <Button size="lg" className="rounded-full px-10 h-14 text-lg bg-primary hover:bg-primary/90 text-white font-semibold shadow-xl shadow-primary/20">
              Start Your Journey
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
