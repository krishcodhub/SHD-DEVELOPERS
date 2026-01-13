import { PageHeader } from "@/components/PageHeader";
import { User, Users, Briefcase } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="About Us" 
        subtitle="We blend civil engineering precision with architectural creativity to build homes that last." 
      />

      {/* Main Content */}
      <section className="py-20">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-slate-900 font-semibold">SHREE HARIVANSH DEVELOPERS</strong> is a residential design and planning consultancy founded with the vision of providing homeowners clear, practical, and buildable design solutions.
              </p>
              <p>
                With a strong background in civil engineering and architectural planning, we understand both design intent and on-site execution. This combination allows us to create designs that are not only visually balanced but also structurally sound, cost-efficient, and easy to execute.
              </p>
              <p>
                Our work is focused on clarity before construction. Many construction problems arise due to unclear planning, missing details, and unrealistic designs. We solve this by delivering detailed drawings, transparent estimates, and step-by-step guidance to our clients.
              </p>
              <p>
                We work closely with homeowners to understand their requirements, budget, and long-term needs. Whether the house is planned for self-use or rental purposes, our goal remains the same — provide clarity, control, and confidence before construction starts.
              </p>
            </div>
            
            {/* Team/Structure Card */}
            <div className="bg-slate-50 rounded-3xl p-8 md:p-10 border border-border">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <Users className="w-6 h-6 text-primary" /> Our Team Structure
              </h3>
              
              <div className="space-y-8">
                <TeamMember 
                  role="Founder & Lead Consultant"
                  qualifications="Civil Engineer | Architecture Diploma"
                  description="Oversees planning, estimation, and site coordination ensuring technical precision."
                  icon={<User className="w-6 h-6 text-white" />}
                  color="bg-primary"
                />
                
                <TeamMember 
                  role="Support Executive"
                  qualifications="Customer Service"
                  description="Manages client coordination, follow-ups, and scheduling for a smooth experience."
                  icon={<Briefcase className="w-6 h-6 text-white" />}
                  color="bg-secondary"
                />
                
                <TeamMember 
                  role="Associate Professionals"
                  qualifications="Freelance Network"
                  description="Structural engineers, 3D visualization experts, and interior consultants on demand."
                  icon={<Users className="w-6 h-6 text-white" />}
                  color="bg-slate-600"
                />
              </div>
              
              <div className="mt-8 pt-8 border-t border-slate-200 text-center">
                <p className="text-sm text-slate-500 font-medium">
                  This lean structure allows us to deliver professional-quality output with flexibility and cost efficiency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container-width text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Our Core Belief</h2>
          <p className="text-xl md:text-2xl font-light leading-relaxed text-slate-300">
            "At SHREE HARIVANSH DEVELOPERS, we believe in honest consultation, professional integrity, and long-term client relationships."
          </p>
        </div>
      </section>
    </div>
  );
}

function TeamMember({ role, qualifications, description, icon, color }: any) {
  return (
    <div className="flex gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${color}`}>
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-slate-900 text-lg">{role}</h4>
        <div className="text-sm font-semibold text-primary mb-1">{qualifications}</div>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
