import { Link } from "react-router-dom";
import { Smartphone } from "lucide-react";
import eventifyLogo from "@/assets/eventify-logo.png";

const Footer = () => (
  <footer className="bg-primary py-10 px-5 md:px-16">
    {/* App Download Section */}
    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8 pb-8 border-b border-primary-foreground/10">
      <div className="flex items-center gap-3">
        <Smartphone className="w-6 h-6 text-secondary" />
        <div>
          <h3 className="font-heading font-bold text-primary-foreground text-base">Download Our Mobile App</h3>
          <p className="text-primary-foreground/60 text-sm">Get the full Eventify experience on your phone</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Link
          to="/download/android"
          className="flex items-center gap-2.5 border border-primary-foreground/20 rounded-lg px-4 py-2.5 hover:border-secondary hover:bg-primary-foreground/5 transition-all"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-primary-foreground" fill="currentColor">
            <path d="M3.18 23.77l8.27-14.3-8.27-8.27v22.57zm1.72 1.23l10.2-5.88-3.15-3.15-7.05 9.03zm0-25L11.95 9l3.15-3.15L4.9 0zm20.1 12.5L21.47 10l-4.32 2.5L21.47 15l3.53-2.5zM14.63 13.7L5.57 18.95l7.06-9.03 2 3.78z"/>
          </svg>
          <div className="flex flex-col">
            <span className="text-primary-foreground/60 text-[10px] leading-none uppercase tracking-wide">Get it on</span>
            <span className="text-primary-foreground font-heading font-bold text-sm leading-tight">Google Play</span>
          </div>
        </Link>
        <Link
          to="/download/ios"
          className="flex items-center gap-2.5 border border-primary-foreground/20 rounded-lg px-4 py-2.5 hover:border-secondary hover:bg-primary-foreground/5 transition-all"
        >
          <svg viewBox="0 0 384 512" className="w-5 h-6 text-primary-foreground" fill="currentColor">
            <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-62.1 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
          </svg>
          <div className="flex flex-col">
            <span className="text-primary-foreground/60 text-[10px] leading-none uppercase tracking-wide">Download on the</span>
            <span className="text-primary-foreground font-heading font-bold text-sm leading-tight">App Store</span>
          </div>
        </Link>
      </div>
    </div>

    {/* Bottom bar */}
    <div className="flex items-center justify-between flex-wrap gap-4">
      <img src={eventifyLogo} alt="Eventify" className="h-7 w-auto object-contain" />
      <p className="text-primary-foreground/50 text-sm">© {new Date().getFullYear()} Eventify. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
