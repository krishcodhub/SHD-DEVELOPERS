import { PageHeader } from "@/components/PageHeader";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSchema, type InsertContact } from "@shared/schema";
import { useSubmitContact } from "@/hooks/use-contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  const mutation = useSubmitContact();
  
  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertContact) => {
    mutation.mutate(data, {
      onSuccess: () => form.reset(),
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <PageHeader 
        title="Contact Us" 
        subtitle="Get in touch for a free consultation. Let's build something great together." 
      />

      <div className="container-width py-20">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Get In Touch</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Whether you have a plot ready or are just exploring possibilities, we are here to help you plan the right way.
              </p>
              
              <div className="space-y-6">
                <ContactItem 
                  icon={<MapPin className="w-6 h-6" />}
                  title="Visit Us"
                  content="Ratlam, Madhya Pradesh"
                />
                <ContactItem 
                  icon={<Phone className="w-6 h-6" />}
                  title="Call Us"
                  content={
                    <a href="tel:+919203578017" className="hover:text-primary transition-colors">+91-9203578017</a>
                  }
                />
                <ContactItem 
                  icon={<Mail className="w-6 h-6" />}
                  title="Email Us"
                  content={
                    <a href="mailto:shreeharivanshdevelopers@gmail.com" className="hover:text-primary transition-colors">shreeharivanshdevelopers@gmail.com</a>
                  }
                />
                <ContactItem 
                  icon={<Clock className="w-6 h-6" />}
                  title="Working Hours"
                  content="Mon - Sat: 10:00 AM - 7:00 PM"
                />
              </div>
            </div>

            {/* Map Placeholder - could be a real map iframe */}
            <div className="bg-slate-200 w-full h-64 rounded-2xl flex items-center justify-center text-slate-500 font-medium">
              Ratlam, Madhya Pradesh Map Location
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-border">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Send a Message</h3>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} className="h-12 bg-slate-50 border-slate-200" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" {...field} className="h-12 bg-slate-50 border-slate-200" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+91 98765 43210" {...field} value={field.value || ""} className="h-12 bg-slate-50 border-slate-200" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>How can we help you?</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about your plot size, requirements, or any questions..." 
                          className="min-h-[150px] bg-slate-50 border-slate-200 resize-none" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  disabled={mutation.isPending}
                  className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary/90 text-white"
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactItem({ icon, title, content }: { icon: React.ReactNode, title: string, content: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-slate-900">{title}</h4>
        <div className="text-muted-foreground mt-1 text-lg">{content}</div>
      </div>
    </div>
  );
}
