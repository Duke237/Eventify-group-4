import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { X, Eye, EyeOff, Mail, ArrowLeft, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import eventifyLogo from "@/assets/eventify-logo.png";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

interface AuthModalProps {
  isOpen: boolean;
  mode: "login" | "signup";
  onClose: () => void;
  onSwitchMode: (mode: "login" | "signup") => void;
}

type ForgotStep = "email" | "code" | "newPassword";

const AuthModal = ({ isOpen, mode, onClose, onSwitchMode }: AuthModalProps) => {
  const { signUp, signIn } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Forgot password state
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotStep, setForgotStep] = useState<ForgotStep>("email");
  const [resetEmail, setResetEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  if (!isOpen) return null;

  const resetForgotState = () => {
    setForgotMode(false);
    setForgotStep("email");
    setResetEmail("");
    setOtpCode("");
    setNewPassword("");
    setConfirmPassword("");
    setError("");
  };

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
        // Check if this user is admin and redirect
        const { data: roleData } = await supabase
          .from("user_roles")
          .select("role")
          .eq("role", "admin")
          .maybeSingle();
        if (roleData) {
          navigate("/admin");
        }
      }
      onClose();
      setFullName(""); setEmail(""); setPassword("");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async () => {
    if (!resetEmail) { setError("Enter your email"); return; }
    setError("");
    setLoading(true);
    try {
      const { data, error: fnErr } = await supabase.functions.invoke("send-otp", {
        body: { email: resetEmail, action: "send" },
      });
      if (fnErr) throw fnErr;
      if (data?.error) throw new Error(data.error);
      setForgotStep("code");
      toast({ title: "Code sent!", description: "Check your email for the 6-digit code." });
    } catch (err: any) {
      setError(err.message || "Failed to send code");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndReset = async () => {
    if (otpCode.length !== 6) { setError("Enter the full 6-digit code"); return; }
    setForgotStep("newPassword");
    setError("");
  };

  const handleSetNewPassword = async () => {
    if (newPassword.length < 6) { setError("Password must be at least 6 characters"); return; }
    if (newPassword !== confirmPassword) { setError("Passwords don't match"); return; }
    setError("");
    setLoading(true);
    try {
      const { data, error: fnErr } = await supabase.functions.invoke("verify-otp", {
        body: { email: resetEmail, code: otpCode, newPassword },
      });
      if (fnErr) throw fnErr;
      if (data?.error) throw new Error(data.error);
      toast({ title: "Password reset!", description: "You can now log in with your new password." });
      resetForgotState();
    } catch (err: any) {
      setError(err.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  // Forgot password flow UI
  if (forgotMode) {
    return (
      <div className="fixed inset-0 z-[1000] bg-foreground/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => { resetForgotState(); onClose(); }}>
        <div className="w-full max-w-md bg-card rounded-2xl shadow-2xl p-8" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between mb-6">
            <img src={eventifyLogo} alt="Eventify" className="h-7 mix-blend-multiply" />
            <button onClick={() => { resetForgotState(); onClose(); }} className="bg-transparent border-none text-muted-foreground hover:text-foreground p-1 rounded-md">
              <X className="w-5 h-5" />
            </button>
          </div>

          {forgotStep === "email" && (
            <>
              <h2 className="font-heading font-bold text-xl text-card-foreground mb-2">Forgot Password</h2>
              <p className="text-muted-foreground text-sm mb-5">Enter your email and we'll send you a 6-digit verification code.</p>
              <div className="flex flex-col gap-3">
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="w-full h-12 border-[1.5px] border-input rounded-lg px-4 text-sm text-foreground outline-none focus:border-ring transition-colors bg-transparent"
                  autoFocus
                />
                {error && <p className="text-destructive text-sm font-semibold">{error}</p>}
                <button
                  onClick={handleSendOtp}
                  disabled={loading}
                  className="w-full h-12 bg-primary text-secondary rounded-lg font-heading font-bold hover:brightness-110 transition-all disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Send Verification Code"}
                </button>
                <button onClick={resetForgotState} className="text-sm text-muted-foreground bg-transparent border-none cursor-pointer hover:underline">
                  Back to Login
                </button>
              </div>
            </>
          )}

          {forgotStep === "code" && (
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <h2 className="font-heading font-bold text-xl text-card-foreground">Enter Verification Code</h2>
              <p className="text-muted-foreground text-sm">
                We sent a 6-digit code to <span className="font-semibold text-foreground">{resetEmail}</span>
              </p>
              <div className="flex justify-center my-2">
                <InputOTP maxLength={6} value={otpCode} onChange={setOtpCode}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>
              {error && <p className="text-destructive text-sm font-semibold">{error}</p>}
              <button
                onClick={handleVerifyAndReset}
                disabled={loading || otpCode.length !== 6}
                className="w-full h-12 bg-primary text-secondary rounded-lg font-heading font-bold hover:brightness-110 transition-all disabled:opacity-50"
              >
                Verify Code
              </button>
              <button
                onClick={handleSendOtp}
                disabled={loading}
                className="text-sm text-primary bg-transparent border-none cursor-pointer hover:underline font-semibold"
              >
                {loading ? "Resending..." : "Resend Code"}
              </button>
              <button
                onClick={() => { setForgotStep("email"); setError(""); }}
                className="flex items-center gap-1 text-sm text-muted-foreground bg-transparent border-none cursor-pointer hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Change email
              </button>
            </div>
          )}

          {forgotStep === "newPassword" && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col items-center gap-2 mb-2">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <ShieldCheck className="w-8 h-8 text-primary" />
                </div>
                <h2 className="font-heading font-bold text-xl text-card-foreground">Set New Password</h2>
                <p className="text-muted-foreground text-sm text-center">Code verified! Create your new password below.</p>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm text-muted-foreground font-semibold">New Password</label>
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-12 border-[1.5px] border-input rounded-lg px-4 pr-12 text-sm text-foreground outline-none focus:border-ring transition-colors bg-transparent"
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
              <div className="flex flex-col gap-1.5">
                <label className="text-sm text-muted-foreground font-semibold">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-12 border-[1.5px] border-input rounded-lg px-4 text-sm text-foreground outline-none focus:border-ring transition-colors bg-transparent"
                  minLength={6}
                />
              </div>
              {error && <p className="text-destructive text-sm font-semibold">{error}</p>}
              <button
                onClick={handleSetNewPassword}
                disabled={loading}
                className="w-full h-12 bg-primary text-secondary rounded-lg font-heading font-bold hover:brightness-110 transition-all disabled:opacity-50"
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[1000] bg-foreground/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="w-full max-w-[940px] flex rounded-2xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {/* Left panel */}
        <div className="hidden sm:flex w-[300px] flex-shrink-0 bg-primary flex-col p-10 relative overflow-hidden">
          <div className="absolute top-4 left-4 w-6 h-6 border-[3px] border-muted-foreground/35" />
          <div className="absolute top-4 left-12 w-6 h-6 border-[3px] border-muted-foreground/35" />
          <img src={eventifyLogo} alt="Eventify" className="h-7 w-auto object-contain self-start mix-blend-multiply" />
          <h2 className="text-card font-heading font-bold text-2xl leading-relaxed mt-auto whitespace-pre-line">
            {mode === "signup"
              ? "Discover tailored\nevents.\nSign up for\npersonalized\nrecommendations."
              : "Discover tailored\nevents.\nLog in for\npersonalized\nrecommendations."}
          </h2>
        </div>

        {/* Right panel */}
        <div className="flex-1 bg-card p-8 sm:p-10 flex flex-col overflow-y-auto max-h-[92vh] relative">
          <button onClick={onClose} className="absolute top-4 right-4 bg-transparent border-none text-muted-foreground hover:text-foreground transition-colors p-1 rounded-md">
            <X className="w-6 h-6" />
          </button>

          <h1 className="font-heading font-bold text-2xl text-card-foreground mb-2">
            {mode === "signup" ? "Create Account" : "Login"}
          </h1>
          <p className="text-muted-foreground text-sm mb-6">
            {mode === "signup"
              ? "Sign up to discover events tailored to your interests."
              : "Welcome back! Log in to continue."}
          </p>

          {/* Social buttons */}
          <div className="flex gap-3 mb-5">
            <button
              type="button"
              onClick={async () => {
                const result = await lovable.auth.signInWithOAuth("google" as any, {
                  redirect_uri: window.location.origin,
                });
                if (result && "error" in result && result.error) {
                  toast({ title: "Error", description: String(result.error), variant: "destructive" });
                }
              }}
              className="flex-1 h-12 flex items-center justify-center gap-2 border border-input rounded-lg bg-transparent text-foreground text-sm font-medium hover:bg-muted transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
            <button
              type="button"
              onClick={async () => {
                const result = await lovable.auth.signInWithOAuth("apple" as any, {
                  redirect_uri: window.location.origin,
                });
                if (result && "error" in result && result.error) {
                  toast({ title: "Error", description: String(result.error), variant: "destructive" });
                }
              }}
              className="flex-1 h-12 flex items-center justify-center gap-2 border border-input rounded-lg bg-transparent text-foreground text-sm font-medium hover:bg-muted transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.32 2.32-1.55 4.24-3.74 4.25z"/>
              </svg>
              Continue with Apple
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-border" />
            <span className="text-muted-foreground text-xs">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            {mode === "signup" && (
              <div className="flex flex-col gap-1.5">
                <label className="text-sm text-muted-foreground font-semibold">Full Name</label>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full h-12 border-[1.5px] border-input rounded-lg px-4 text-sm text-foreground outline-none focus:border-ring transition-colors bg-transparent"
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
                className="w-full h-12 border-[1.5px] border-input rounded-lg px-4 text-sm text-foreground outline-none focus:border-ring transition-colors bg-transparent"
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
                  className="w-full h-12 border-[1.5px] border-input rounded-lg px-4 pr-12 text-sm text-foreground outline-none focus:border-ring transition-colors bg-transparent"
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

            {mode === "login" && (
              <button
                type="button"
                onClick={() => { setForgotMode(true); setResetEmail(email); setError(""); }}
                className="text-sm text-primary font-semibold bg-transparent border-none cursor-pointer self-end hover:underline"
              >
                Forgot Password?
              </button>
            )}

            {error && <p className="text-destructive text-sm font-semibold">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-primary text-secondary border-none rounded-lg font-heading text-base font-bold mt-2 hover:brightness-110 transition-all disabled:opacity-50"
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
