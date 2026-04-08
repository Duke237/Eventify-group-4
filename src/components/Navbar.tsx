import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useAdminCheck } from "@/hooks/useAdminCheck";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Plus, User, LogOut, Menu, X, Shield, Ticket, Heart, Settings, ChevronDown } from "lucide-react";
import eventifyLogo from "@/assets/eventify-logo.png";

interface NavbarProps {
  onOpenAuth: (mode: "login" | "signup") => void;
  onCreateEvent: () => void;
}

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Events", path: "/#events" },
  { label: "About", path: "/#about" },
  { label: "Contact", path: "/#contact" },
];

const Navbar = ({ onOpenAuth, onCreateEvent }: NavbarProps) => {
  const { user, profile, signOut } = useAuth();
  const { isAdmin } = useAdminCheck();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileDd, setProfileDd] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const ddRef = useRef<HTMLDivElement>(null);

  const handleSignOut = async () => {
    await signOut();
    setProfileDd(false);
    navigate("/");
  };

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) setProfileDd(false);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfileDd(false);
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const firstName = profile?.full_name?.split(" ")[0] || "Account";

  return (
    <nav className="sticky top-0 z-50 bg-primary h-[72px] flex items-center px-4 md:px-10">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 mr-6 flex-shrink-0">
        <img src={eventifyLogo} alt="Eventify" className="h-8 md:h-9 w-auto object-contain" />
      </Link>

      {/* Center nav links — desktop */}
      <div className="hidden md:flex items-center gap-1 mx-auto">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path || (link.path === "/" && location.pathname === "/");
          return (
            <Link
              key={link.label}
              to={link.path}
              className={`relative text-primary-foreground/80 font-heading text-sm font-medium px-4 py-5 hover:text-primary-foreground transition-colors ${
                isActive ? "text-primary-foreground" : ""
              }`}
            >
              {link.label}
              {isActive && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-secondary rounded-full" />
              )}
            </Link>
          );
        })}
      </div>

      {/* Right side */}
      {user ? (
        <div className="hidden md:flex items-center gap-3 ml-auto">
          <button
            onClick={onCreateEvent}
            className="bg-secondary text-secondary-foreground border-none rounded-lg px-5 py-2.5 font-heading text-sm font-bold hover:brightness-95 transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Create Event
          </button>

          {/* Icon buttons */}
          <button className="flex flex-col items-center gap-0.5 bg-transparent border-none text-primary-foreground/50 hover:text-primary-foreground/80 transition-colors px-2 py-1">
            <Ticket className="w-5 h-5" />
            <span className="text-[10px] font-heading">Tickets</span>
          </button>
          <button className="flex flex-col items-center gap-0.5 bg-transparent border-none text-primary-foreground/50 hover:text-primary-foreground/80 transition-colors px-2 py-1">
            <Heart className="w-5 h-5" />
            <span className="text-[10px] font-heading">Interested</span>
          </button>

          {/* Profile dropdown */}
          <div className="relative" ref={ddRef}>
            <button
              onClick={() => setProfileDd(!profileDd)}
              className="flex items-center gap-2 bg-transparent border-none text-primary-foreground/75 px-3 py-2 rounded-lg hover:bg-primary-foreground/10 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                <User className="w-4 h-4 text-secondary" />
              </div>
              <span className="font-heading text-xs font-semibold max-w-[80px] truncate">
                {firstName}
              </span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${profileDd ? "rotate-180" : ""}`} />
            </button>

            {profileDd && (
              <div className="absolute top-full right-0 mt-2 bg-card rounded-xl min-w-[220px] shadow-xl border py-2 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-4 py-2.5 border-b border-border">
                  <p className="text-sm font-heading font-bold text-card-foreground">{profile?.full_name || "User"}</p>
                </div>
                <Link
                  to="/"
                  onClick={() => setProfileDd(false)}
                  className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-heading text-card-foreground hover:bg-muted transition-colors"
                >
                  <User className="w-4 h-4 text-muted-foreground" /> My Profile
                </Link>
                <Link
                  to="/"
                  onClick={() => setProfileDd(false)}
                  className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-heading text-card-foreground hover:bg-muted transition-colors"
                >
                  <Ticket className="w-4 h-4 text-muted-foreground" /> My Tickets
                </Link>
                <Link
                  to="/"
                  onClick={() => setProfileDd(false)}
                  className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-heading text-card-foreground hover:bg-muted transition-colors"
                >
                  <Heart className="w-4 h-4 text-muted-foreground" /> Interested Events
                </Link>
                <Link
                  to="/"
                  onClick={() => setProfileDd(false)}
                  className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-heading text-card-foreground hover:bg-muted transition-colors"
                >
                  <Settings className="w-4 h-4 text-muted-foreground" /> Account Settings
                </Link>
                {isAdmin && (
                  <>
                    <div className="h-px bg-border mx-2 my-1" />
                    <Link
                      to="/admin"
                      onClick={() => setProfileDd(false)}
                      className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-heading text-card-foreground hover:bg-muted transition-colors"
                    >
                      <Shield className="w-4 h-4 text-muted-foreground" /> Admin Panel
                    </Link>
                  </>
                )}
                <div className="h-px bg-border mx-2 my-1" />
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-heading font-medium text-destructive hover:bg-muted transition-colors bg-transparent border-none"
                >
                  <LogOut className="w-4 h-4" /> Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="hidden md:flex items-center gap-2 ml-auto">
          <button
            onClick={() => onOpenAuth("login")}
            className="text-primary-foreground font-heading text-sm font-medium px-4 py-2 bg-transparent border-none rounded-md hover:bg-primary-foreground/10 transition-colors"
          >
            Login
          </button>
          <button
            onClick={() => onOpenAuth("signup")}
            className="bg-secondary text-secondary-foreground font-heading text-sm font-bold px-6 py-2.5 border-none rounded-lg hover:brightness-95 transition-all"
          >
            Sign Up
          </button>
        </div>
      )}

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex items-center bg-transparent border-none p-2 rounded-md hover:bg-primary-foreground/10 ml-auto"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X className="w-6 h-6 text-primary-foreground" /> : <Menu className="w-6 h-6 text-primary-foreground" />}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-[72px] left-0 right-0 bg-primary flex flex-col border-t border-primary-foreground/10 md:hidden z-40 py-3 px-5 animate-in fade-in slide-in-from-top-2 duration-200">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className="text-primary-foreground/85 font-heading text-base font-medium py-3 border-b border-primary-foreground/5"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <>
              <button onClick={() => { onCreateEvent(); setMenuOpen(false); }} className="text-left text-primary-foreground/85 font-heading text-base font-medium py-3 border-b border-primary-foreground/5 bg-transparent border-x-0 border-t-0">
                Create Event
              </button>
              {isAdmin && (
                <Link to="/admin" className="text-primary-foreground/85 font-heading text-base font-medium py-3 border-b border-primary-foreground/5 flex items-center gap-2" onClick={() => setMenuOpen(false)}>
                  <Shield className="w-4 h-4" /> Admin Panel
                </Link>
              )}
              <button onClick={() => { handleSignOut(); setMenuOpen(false); }} className="text-left text-destructive/80 font-heading text-base font-medium py-3 bg-transparent border-none">
                Log Out
              </button>
            </>
          ) : (
            <>
              <button onClick={() => { onOpenAuth("login"); setMenuOpen(false); }} className="text-left text-primary-foreground/85 font-heading text-base font-medium py-3 border-b border-primary-foreground/5 bg-transparent border-x-0 border-t-0">
                Login
              </button>
              <button onClick={() => { onOpenAuth("signup"); setMenuOpen(false); }} className="mt-3 bg-secondary text-secondary-foreground font-heading text-base font-bold py-3 rounded-lg border-none text-center">
                Sign Up
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
