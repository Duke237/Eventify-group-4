import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { eventifyLogoSrc } from "@/assets/logo";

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
            <Link to="/download/android">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" className="h-[42px] w-auto" />
            </Link>
            <Link to="/download/ios">
              <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" className="h-[42px] w-auto" />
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
