import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Smartphone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const DownloadApp = () => {
  const { platform } = useParams<{ platform: string }>();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar onOpenAuth={() => {}} onCreateEvent={() => {}} />

      <section className="flex-1 flex flex-col items-center justify-center px-5 py-16">
        <div className="flex flex-col sm:flex-row items-center gap-8 sm:gap-12 mb-10">
          {/* Android phone frame */}
          <div className="relative w-[180px] h-[340px] rounded-[32px] border-4 border-foreground/20 bg-card shadow-xl flex flex-col items-center justify-center p-6">
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-foreground/10 rounded-full" />
            <svg viewBox="0 0 24 24" className="w-14 h-14 text-ev-green mb-3" fill="currentColor">
              <path d="M3.18 23.77l8.27-14.3-8.27-8.27v22.57zm1.72 1.23l10.2-5.88-3.15-3.15-7.05 9.03zm0-25L11.95 9l3.15-3.15L4.9 0zm20.1 12.5L21.47 10l-4.32 2.5L21.47 15l3.53-2.5zM14.63 13.7L5.57 18.95l7.06-9.03 2 3.78z"/>
            </svg>
            <span className="font-heading font-bold text-sm text-foreground text-center">Google Play</span>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-2 border-foreground/10" />
          </div>

          {/* iOS phone frame */}
          <div className="relative w-[180px] h-[340px] rounded-[32px] border-4 border-foreground/20 bg-card shadow-xl flex flex-col items-center justify-center p-6">
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-foreground/10 rounded-full" />
            <svg viewBox="0 0 384 512" className="w-12 h-14 text-foreground mb-3" fill="currentColor">
              <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-62.1 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
            </svg>
            <span className="font-heading font-bold text-sm text-foreground text-center">App Store</span>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-foreground/15 rounded-full" />
          </div>
        </div>

        <div className="text-center max-w-md">
          <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary-foreground px-4 py-2 rounded-full mb-4">
            <Smartphone className="w-4 h-4" />
            <span className="font-heading font-bold text-xs uppercase tracking-wide">Coming Soon</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl md:text-3xl text-foreground mb-3">
            Mobile App Under Development
          </h1>
          <p className="text-muted-foreground text-base mb-8 leading-relaxed">
            We're working hard to bring the Eventify experience to your {platform === "ios" ? "iPhone" : "Android device"}.
            Stay tuned for updates — it'll be worth the wait!
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-heading font-bold text-sm hover:brightness-110 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DownloadApp;
