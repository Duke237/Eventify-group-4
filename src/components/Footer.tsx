import { Link } from "react-router-dom";
import { Smartphone, Mail, MapPin, Phone, ArrowRight, Instagram, Twitter, Facebook, Youtube } from "lucide-react";
import eventifyLogo from "@/assets/eventify-logo.png";

const Footer = () => (
  <footer className="bg-primary">
    {/* Main Footer Content */}
    <div className="max-w-7xl mx-auto px-5 md:px-16 pt-14 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Brand Column */}
        <div className="lg:col-span-1">
          <img src={eventifyLogo} alt="Eventify" className="h-8 w-auto object-contain mb-4" />
          <p className="text-primary-foreground/60 text-sm leading-relaxed mb-6">
            Discover, create, and share extraordinary events. Your gateway to unforgettable experiences.
          </p>
          <div className="flex items-center gap-3">
            {[
              { icon: Instagram, href: "#" },
              { icon: Twitter, href: "#" },
              { icon: Facebook, href: "#" },
              { icon: Youtube, href: "#" },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/60 hover:bg-secondary hover:text-secondary-foreground transition-all duration-200"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-bold text-primary-foreground text-sm uppercase tracking-wider mb-5">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {["Home", "Browse Events", "Create Event", "Categories"].map((label) => (
              <li key={label}>
                <Link to="/" className="text-primary-foreground/60 text-sm hover:text-secondary transition-colors flex items-center gap-2 group">
                  <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading font-bold text-primary-foreground text-sm uppercase tracking-wider mb-5">
            Contact Us
          </h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-primary-foreground/60 text-sm">
              <Mail className="w-4 h-4 text-secondary flex-shrink-0" />
              support@eventify.com
            </li>
            <li className="flex items-center gap-3 text-primary-foreground/60 text-sm">
              <Phone className="w-4 h-4 text-secondary flex-shrink-0" />
              +1 (555) 123-4567
            </li>
            <li className="flex items-start gap-3 text-primary-foreground/60 text-sm">
              <MapPin className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
              123 Event Street, San Francisco, CA 94102
            </li>
          </ul>
        </div>

        {/* App Download */}
        <div>
          <h4 className="font-heading font-bold text-primary-foreground text-sm uppercase tracking-wider mb-5">
            Get The App
          </h4>
          <p className="text-primary-foreground/60 text-sm mb-4">
            Download our app for the best experience.
          </p>
          <div className="flex flex-col gap-3">
            <Link
              to="/download/android"
              className="flex items-center gap-3 bg-primary-foreground/5 border border-primary-foreground/15 rounded-xl px-4 py-3 hover:border-secondary/60 hover:bg-primary-foreground/10 transition-all group"
            >
              {/* Google Play colored logo */}
              <svg viewBox="0 0 512 512" className="w-7 h-7 flex-shrink-0">
                <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1z" fill="#EA4335" />
                <path d="M47 0C34 6.8 25.3 19.2 25.3 35.3v441.4c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0z" fill="#FBBC04" />
                <path d="M325.3 277.7l-60.1-60.1L47 512l258.3-146.2 19.9-88.1z" fill="#34A853" />
                <path d="M472.4 239.7L385.4 191 325.3 256l60.1 65 87.1-48.7c18.4-10.6 18.4-22 0-32.6z" fill="#4285F4" />
                <path d="M325.3 277.7L385.4 321 104.6 499 325.3 277.7z" fill="#34A853" />
                <path d="M104.6 13L325.3 234.3l60.1-43.3L104.6 13z" fill="#EA4335" />
              </svg>
              <div className="flex flex-col">
                <span className="text-primary-foreground/50 text-[10px] leading-none uppercase tracking-wider">Get it on</span>
                <span className="text-primary-foreground font-heading font-bold text-sm leading-tight">Google Play</span>
              </div>
            </Link>
            <Link
              to="/download/ios"
              className="flex items-center gap-3 bg-primary-foreground/5 border border-primary-foreground/15 rounded-xl px-4 py-3 hover:border-secondary/60 hover:bg-primary-foreground/10 transition-all group"
            >
              {/* Apple logo */}
              <svg viewBox="0 0 384 512" className="w-6 h-7 flex-shrink-0 text-primary-foreground" fill="currentColor">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-62.1 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
              </svg>
              <div className="flex flex-col">
                <span className="text-primary-foreground/50 text-[10px] leading-none uppercase tracking-wider">Download on the</span>
                <span className="text-primary-foreground font-heading font-bold text-sm leading-tight">App Store</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-primary-foreground/5 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-5 mb-10 border border-primary-foreground/10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
            <Mail className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <h4 className="font-heading font-bold text-primary-foreground text-base">Stay in the loop</h4>
            <p className="text-primary-foreground/50 text-sm">Get notified about the hottest events near you.</p>
          </div>
        </div>
        <div className="flex w-full md:w-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 md:w-[260px] px-4 py-3 rounded-l-lg bg-primary-foreground/10 border border-primary-foreground/15 border-r-0 text-primary-foreground text-sm placeholder:text-primary-foreground/30 outline-none focus:border-secondary/50 transition-colors"
          />
          <button className="bg-secondary text-secondary-foreground font-heading font-bold text-sm px-6 py-3 rounded-r-lg border-none hover:brightness-95 transition-all flex-shrink-0">
            Subscribe
          </button>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="border-t border-primary-foreground/10">
      <div className="max-w-7xl mx-auto px-5 md:px-16 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-primary-foreground/40 text-sm">© {new Date().getFullYear()} Eventify. All rights reserved.</p>
        <div className="flex items-center gap-6">
          {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((label) => (
            <a key={label} href="#" className="text-primary-foreground/40 text-sm hover:text-primary-foreground/70 transition-colors">
              {label}
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
