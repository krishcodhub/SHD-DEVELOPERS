import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Ruler, FileText, IndianRupee, Box, HardHat, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-slate-900">
        {/* Abstract Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary to-transparent" />
          {/* Engineering grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
        
        <div className="container-width relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="space-y-8"
            >
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-primary-foreground/90 backdrop-blur-sm border border-white/20">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                <span className="text-sm font-medium">Residential Design & Planning Consultant</span>
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
                Plan Your House <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-foreground to-secondary-foreground">The Right Way</span>
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                Practical planning, cost control, and smooth execution. We help homeowners in Ratlam and beyond build stress-free, transparent, and efficient homes.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/contact">
                  <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all">
                    Free Consultation
                  </Button>
                </Link>
                <Link href="/services">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-slate-600 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm">
                    Explore Services
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container-width">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              {/* Unsplash image of blueprints/planning */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                {/* Construction/Blueprint Image */}
                <img 
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80" 
                  alt="Architectural planning and blueprints" 
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <p className="font-bold text-xl">Good planning saves money.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Building a house is a journey. Start with a map.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Based in Ratlam, Madhya Pradesh, we provide complete residential planning solutions including floor planning, working drawings, cost estimation, 3D visualization, and construction coordination.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our focus is on clarity. Good planning on paper saves money, time, and confusion on site. We ensure your dream home is not just beautiful, but practical and buildable.
              </p>
              
              <div className="pt-4">
                <Link href="/about">
                  <Button variant="ghost" className="text-primary hover:text-primary/80 hover:bg-primary/5 pl-0 text-lg font-semibold group">
                    About Our Vision <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
        <div className="container-width relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Core Services</h2>
            <p className="text-muted-foreground text-lg">Comprehensive planning solutions tailored for homeowners.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<Ruler className="w-8 h-8 text-primary" />}
              title="Floor Planning"
              description="Efficient layouts designed for daily usability, ventilation, and natural light."
            />
            <ServiceCard 
              icon={<FileText className="w-8 h-8 text-secondary" />}
              title="Working Drawings"
              description="Clear, execution-ready drawings that help contractors work without confusion."
            />
            <ServiceCard 
              icon={<IndianRupee className="w-8 h-8 text-orange-500" />}
              title="Cost Estimation"
              description="Transparent estimates to plan budgets and avoid unexpected expenses."
            />
            <ServiceCard 
              icon={<Box className="w-8 h-8 text-blue-500" />}
              title="3D Visualization"
              description="Realistic exterior and interior views to visualize the project before execution."
            />
            <ServiceCard 
              icon={<HardHat className="w-8 h-8 text-slate-700" />}
              title="Construction Coordination"
              description="Guidance and support during construction to ensure drawings are followed."
            />
            <div className="bg-primary text-primary-foreground rounded-2xl p-8 shadow-lg flex flex-col justify-center items-center text-center space-y-4 transform hover:-translate-y-1 transition-transform cursor-pointer group">
              <h3 className="text-xl font-bold">Ready to start?</h3>
              <p className="text-primary-foreground/80">Get a free first consultation for your plot.</p>
              <Link href="/contact">
                <Button variant="secondary" className="w-full mt-4 bg-white text-primary hover:bg-slate-100">Contact Us</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container-width">
          <div className="bg-slate-900 rounded-[2rem] p-8 md:p-16 text-center shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
            
            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white">Why Choose Shree Harivansh?</h2>
              
              <div className="grid md:grid-cols-2 gap-6 text-left pt-8">
                {[
                  "Strong civil + architectural understanding",
                  "Practical designs for real construction",
                  "Transparent estimation & honest consultation",
                  "Direct involvement of lead consultant",
                  "Clear communication & structured workflow",
                  "Cost-efficient & future-ready planning"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 className="w-6 h-6 text-secondary shrink-0" />
                    <span className="text-lg">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-8">
                <Link href="/contact">
                  <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-bold h-14 px-10 rounded-full text-lg">
                    Book Your Consultation
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="bg-slate-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
