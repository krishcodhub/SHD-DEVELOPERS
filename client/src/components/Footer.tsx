import { Link } from "wouter";
import { Hammer, MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-100 py-16">
      <div className="container-width grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-lg">
              <Hammer className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-tight text-white">
                SHREE HARIVANSH
              </span>
              <span className="font-sans text-xs font-medium tracking-wider text-slate-400">
                DEVELOPERS
              </span>
            </div>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Professional residential design and planning consultants committed to clarity, quality, and cost-efficiency in construction.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-display font-semibold text-lg mb-6 text-white">Quick Links</h3>
          <ul className="space-y-4">
            <li><Link href="/" className="text-slate-400 hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/about" className="text-slate-400 hover:text-primary transition-colors">About Us</Link></li>
            <li><Link href="/services" className="text-slate-400 hover:text-primary transition-colors">Services</Link></li>
            <li><Link href="/process" className="text-slate-400 hover:text-primary transition-colors">Our Process</Link></li>
            <li><Link href="/contact" className="text-slate-400 hover:text-primary transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-display font-semibold text-lg mb-6 text-white">Services</h3>
          <ul className="space-y-4">
            <li className="text-slate-400">Floor Planning</li>
            <li className="text-slate-400">Working Drawings</li>
            <li className="text-slate-400">Cost Estimation</li>
            <li className="text-slate-400">3D Visualization</li>
            <li className="text-slate-400">Site Coordination</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display font-semibold text-lg mb-6 text-white">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span className="text-slate-400">Ratlam, Madhya Pradesh, India</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <a href="tel:+919203578017" className="text-slate-400 hover:text-white transition-colors">+91-9203578017</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              <a href="mailto:shreeharivanshdevelopers@gmail.com" className="text-slate-400 hover:text-white transition-colors break-all">shreeharivanshdevelopers@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container-width mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Shree Harivansh Developers. All rights reserved.</p>
      </div>
    </footer>
  );
}
