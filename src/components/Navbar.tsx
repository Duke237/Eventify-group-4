import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useAdminCheck } from "@/hooks/useAdminCheck";
import { Link, useNavigate } from "react-router-dom";
import { Plus, User, LogOut, Menu, X, Shield } from "lucide-react";
import eventifyLogo from "@/assets/eventify-logo.png";

interface NavbarProps {
  onOpenAuth: (mode: "login" | "signup") => void;
  onCreateEvent: () => void;
}

const Navbar = ({ onOpenAuth, onCreateEvent }: NavbarProps) => {
  const { user, profile, signOut } = useAuth();
  const { isAdmin } = useAdminCheck();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileDd, setProfileDd] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    setProfileDd(false);
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-primary h-[72px] flex items-center px-4 md:px-10 gap-2">
      <Link to="/" className="flex items-center mr-auto">
        <img src={eventifyLogo} alt="Eventify" className="h-8 md:h-9 w-auto object-contain" />
      </Link>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-1">
        <Link to="/" className="text-primary-foreground font-heading text-sm font-medium px-3 py-2 rounded-md hover:bg-primary-foreground/10 transition-colors">
          Home
        </Link>
      </div>

      {user ? (
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={onCreateEvent}
            className="bg-secondary text-secondary-foreground border-none rounded-lg px-4 py-2 font-heading text-sm font-bold hover:brightness-95 transition-all"
          >
            <Plus className="inline w-4 h-4 mr-1 -mt-0.5" />
            Create Event
          </button>

          <div className="relative">
            <button
              onClick={() => setProfileDd(!profileDd)}
              className="flex items-center gap-2 bg-transparent border-none text-primary-foreground/75 px-3 py-2 rounded-lg hover:bg-primary-foreground/10 transition-colors"
            >
              <User className="w-5 h-5" />
              <span className="font-heading text-xs font-semibold max-w-[100px] truncate">
                {profile?.full_name || "Account"}
              </span>
            </button>

            {profileDd && (
              <div className="absolute top-full right-0 mt-2 bg-card rounded-xl min-w-[200px] shadow-xl border py-2 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-4 py-2 text-sm font-heading font-semibold text-card-foreground">
                  {profile?.full_name || "User"}
                </div>
                <div className="h-px bg-border mx-0 my-1" />
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setProfileDd(false)}
                    className="flex items-center gap-2 w-full px-4 py-2.5 text-sm font-heading font-medium text-card-foreground hover:bg-muted transition-colors"
                  >
                    <Shield className="w-4 h-4 text-muted-foreground" />
                    Admin Panel
                  </Link>
                )}
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 w-full px-4 py-2.5 text-sm font-heading font-medium text-card-foreground hover:bg-muted transition-colors"
                >
                  <LogOut className="w-4 h-4 text-muted-foreground" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="hidden md:flex items-center gap-1">
          <button
            onClick={() => onOpenAuth("login")}
            className="text-primary-foreground font-heading text-sm font-medium px-3 py-2 bg-transparent border-none rounded-md hover:bg-primary-foreground/10 transition-colors"
          >
            Log In
          </button>
          <button
            onClick={() => onOpenAuth("signup")}
            className="bg-secondary text-secondary-foreground font-heading text-sm font-bold px-5 py-2 border-none rounded-lg hover:brightness-95 transition-all"
          >
            Sign Up
          </button>
        </div>
      )}

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1 bg-transparent border-none p-1.5 rounded-md hover:bg-primary-foreground/10"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X className="w-6 h-6 text-primary-foreground" /> : <Menu className="w-6 h-6 text-primary-foreground" />}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-[72px] left-0 right-0 bg-primary flex flex-col border-t border-primary-foreground/10 md:hidden z-40 py-2 px-5">
          <Link to="/" className="text-primary-foreground/85 font-heading text-base font-medium py-3 border-b border-primary-foreground/5" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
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
              <button onClick={() => { handleSignOut(); setMenuOpen(false); }} className="text-left text-primary-foreground/85 font-heading text-base font-medium py-3 bg-transparent border-none">
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button onClick={() => { onOpenAuth("login"); setMenuOpen(false); }} className="text-left text-primary-foreground/85 font-heading text-base font-medium py-3 border-b border-primary-foreground/5 bg-transparent border-x-0 border-t-0">
                Log In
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
