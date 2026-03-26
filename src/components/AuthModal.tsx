import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { X, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AuthModalProps {
  isOpen: boolean;
  mode: "login" | "signup";
  onClose: () => void;
  onSwitchMode: (mode: "login" | "signup") => void;
}

const AuthModal = ({ isOpen, mode, onClose, onSwitchMode }: AuthModalProps) => {
  const { signUp, signIn } = useAuth();
  const { toast } = useToast();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "signup") {
        if (!fullName.trim()) { setError("Name is required"); setLoading(false); return; }
        await signUp(email, password, fullName);
        toast({ title: "Account created!", description: "Welcome to Eventify." });
      } else {
        await signIn(email, password);
        toast({ title: "Welcome back!" });
      }
      onClose();
      setFullName(""); setEmail(""); setPassword("");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-foreground/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="w-full max-w-[940px] flex rounded-2xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {/* Left panel */}
        <div className="hidden sm:flex w-[300px] flex-shrink-0 bg-primary flex-col p-10 relative">
          <span className="font-display text-secondary text-2xl">Eventify</span>
          <h2 className="text-primary-foreground font-heading font-bold text-2xl leading-relaxed mt-auto">
            {mode === "signup" ? "Join the\ncommunity\nof events" : "Welcome\nback to\nEventify"}
          </h2>
        </div>

        {/* Right panel */}
        <div className="flex-1 bg-card p-8 sm:p-10 flex flex-col overflow-y-auto max-h-[92vh] relative">
          <button onClick={onClose} className="absolute top-4 right-4 bg-transparent border-none text-muted-foreground hover:text-foreground transition-colors p-1 rounded-md">
            <X className="w-6 h-6" />
          </button>

          <h1 className="font-heading font-bold text-2xl text-card-foreground mb-6">
            {mode === "signup" ? "Create Account" : "Welcome back"}
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            {mode === "signup" && (
              <div className="flex flex-col gap-1.5">
                <label className="text-sm text-muted-foreground font-semibold">Full Name</label>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full h-12 border-[1.5px] border-input rounded-lg px-4 text-sm text-foreground outline-none focus:border-primary transition-colors bg-transparent"
                />
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-muted-foreground font-semibold">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full h-12 border-[1.5px] border-input rounded-lg px-4 text-sm text-foreground outline-none focus:border-primary transition-colors bg-transparent"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-muted-foreground font-semibold">Password</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-12 border-[1.5px] border-input rounded-lg px-4 pr-12 text-sm text-foreground outline-none focus:border-primary transition-colors bg-transparent"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none text-muted-foreground hover:text-foreground"
                >
                  {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {error && <p className="text-destructive text-sm font-semibold">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-primary text-primary-foreground border-none rounded-lg font-heading text-base font-bold mt-2 hover:brightness-110 transition-all disabled:opacity-50"
            >
              {loading ? "Please wait..." : mode === "signup" ? "Create Account" : "Log In"}
            </button>
          </form>

          <p className="mt-4 text-sm text-muted-foreground">
            {mode === "signup" ? "Already have an account? " : "Don't have an account? "}
            <button
              onClick={() => { onSwitchMode(mode === "signup" ? "login" : "signup"); setError(""); }}
              className="text-foreground font-bold underline bg-transparent border-none cursor-pointer"
            >
              {mode === "signup" ? "Log In" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
