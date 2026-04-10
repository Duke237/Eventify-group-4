import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import eventifyLogo from "@/assets/eventify-logo.png";

const footerLinks = {
  categories: [
    "Concerts & Gigs",
    "Festivals & Lifestyle",
    "Business & Networking",
    "Food & Drinks",
    "Performing Arts",
    "Sports & Outdoors",
    "Exhibitions",
    "Workshops, Conferences & Classes",
  ],
  companyInfo: ["About Us", "Contact Us", "Careers", "FAQs", "Terms of Service", "Privacy Policy"],
  help: ["Account Support", "Listing Events", "Event Ticketing", "Ticket Purchase Terms & Conditions"],
  social: [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "Youtube" },
  ],
};

const Footer = () => (
  <footer className="bg-primary">
    <div className="max-w-7xl mx-auto px-5 md:px-16 pt-14 pb-10">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
        {/* Categories */}
        <div className="col-span-2 sm:col-span-1">
          <h4 className="font-heading font-bold text-primary-foreground text-sm mb-5">Categories</h4>
          <ul className="space-y-2.5">
            {footerLinks.categories.map((label) => (
              <li key={label}>
                <a href="#" className="text-ev-lgray text-sm hover:text-secondary transition-colors">{label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h4 className="font-heading font-bold text-primary-foreground text-sm mb-5">Follow Us</h4>
          <div className="flex flex-col gap-3">
            {footerLinks.social.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-2.5 text-ev-lgray text-sm hover:text-secondary transition-colors"
              >
                <Icon className="w-4 h-4" /> {label}
              </a>
            ))}
          </div>
        </div>

        {/* Company Info */}
        <div>
          <h4 className="font-heading font-bold text-primary-foreground text-sm mb-5">Company Info</h4>
          <ul className="space-y-2.5">
            {footerLinks.companyInfo.map((label) => (
              <li key={label}>
                <a href="#" className="text-ev-lgray text-sm hover:text-secondary transition-colors">{label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Help */}
        <div>
          <h4 className="font-heading font-bold text-primary-foreground text-sm mb-5">Help</h4>
          <ul className="space-y-2.5">
            {footerLinks.help.map((label) => (
              <li key={label}>
                <a href="#" className="text-ev-lgray text-sm hover:text-secondary transition-colors">{label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Download The App */}
        <div>
          <h4 className="font-heading font-bold text-primary-foreground text-sm mb-5">Download The App</h4>
          <div className="flex flex-col gap-3">
            <Link
              to="/download/android"
              className="flex items-center gap-3 border border-primary-foreground/20 rounded-xl px-4 py-3 hover:border-secondary/50 transition-all"
            >
              <svg viewBox="0 0 512 512" className="w-6 h-6 flex-shrink-0">
                <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1z" fill="#EA4335" />
                <path d="M47 0C34 6.8 25.3 19.2 25.3 35.3v441.4c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0z" fill="#FBBC04" />
                <path d="M325.3 277.7l-60.1-60.1L47 512l258.3-146.2 19.9-88.1z" fill="#34A853" />
                <path d="M472.4 239.7L385.4 191 325.3 256l60.1 65 87.1-48.7c18.4-10.6 18.4-22 0-32.6z" fill="#4285F4" />
                <path d="M325.3 277.7L385.4 321 104.6 499 325.3 277.7z" fill="#34A853" />
                <path d="M104.6 13L325.3 234.3l60.1-43.3L104.6 13z" fill="#EA4335" />
              </svg>
              <div className="flex flex-col">
                <span className="text-primary-foreground/40 text-[10px] uppercase tracking-wider leading-none">Get it on</span>
                <span className="text-primary-foreground font-heading font-bold text-sm leading-tight">Google Play</span>
              </div>
            </Link>
            <Link
              to="/download/ios"
              className="flex items-center gap-3 border border-primary-foreground/20 rounded-xl px-4 py-3 hover:border-secondary/50 transition-all"
            >
              <svg viewBox="0 0 384 512" className="w-5 h-6 flex-shrink-0 text-primary-foreground" fill="currentColor">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-62.1 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
              </svg>
              <div className="flex flex-col">
                <span className="text-primary-foreground/40 text-[10px] uppercase tracking-wider leading-none">Download on the</span>
                <span className="text-primary-foreground font-heading font-bold text-sm leading-tight">App Store</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom bar */}
    <div className="border-t border-primary-foreground/10">
      <div className="max-w-7xl mx-auto px-5 md:px-16 py-5 flex items-center justify-center">
        <p className="text-ev-lgray text-sm text-center">
          © {new Date().getFullYear()} Eventify. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
