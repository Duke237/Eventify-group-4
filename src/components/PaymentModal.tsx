import { useState, useEffect } from "react";
import {
  X, CreditCard, Smartphone, Loader2, CheckCircle2, Mail,
  Shield, Lock, Zap, Landmark, Phone, Wallet, ArrowLeft,
  CircleDollarSign, AlertCircle
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  eventTitle: string;
  amount: number;
}

type PaymentMethod = "card" | "google_pay" | "paypal" | "stripe" | "mtn" | "orange" | "fapshi";

const METHODS: { id: PaymentMethod; label: string; Icon: React.ElementType; color: string; accent: string }[] = [
  { id: "card", label: "Virtual Card", Icon: CreditCard, color: "bg-blue-500/10 border-blue-500/30", accent: "text-blue-600" },
  { id: "google_pay", label: "Google Pay", Icon: Wallet, color: "bg-muted/60 border-border", accent: "text-foreground" },
  { id: "paypal", label: "PayPal", Icon: CircleDollarSign, color: "bg-sky-500/10 border-sky-500/30", accent: "text-sky-700" },
  { id: "stripe", label: "Stripe", Icon: Zap, color: "bg-violet-500/10 border-violet-500/30", accent: "text-violet-700" },
  { id: "mtn", label: "MTN MoMo", Icon: Phone, color: "bg-yellow-500/10 border-yellow-500/30", accent: "text-yellow-700" },
  { id: "orange", label: "Orange Money", Icon: Smartphone, color: "bg-orange-500/10 border-orange-500/30", accent: "text-orange-700" },
  { id: "fapshi", label: "Fapshi", Icon: Landmark, color: "bg-emerald-500/10 border-emerald-500/30", accent: "text-emerald-700" },
];

const PaymentModal = ({ isOpen, onClose, onSuccess, eventTitle, amount }: PaymentModalProps) => {
  const [method, setMethod] = useState<PaymentMethod | null>(null);
  const [step, setStep] = useState<"select" | "form" | "processing" | "verifying" | "success">("select");
  const [progress, setProgress] = useState(0);

  // Card fields
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");

  // Mobile money fields
  const [phoneNumber, setPhoneNumber] = useState("");

  // PayPal / email fields
  const [email, setEmail] = useState("");

  // Processing simulation
  useEffect(() => {
    if (step === "processing") {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            clearInterval(interval);
            return 100;
          }
          return p + Math.random() * 15 + 5;
        });
      }, 300);
      const timer = setTimeout(() => {
        clearInterval(interval);
        setProgress(100);
        setStep("verifying");
      }, 2200);
      return () => { clearInterval(interval); clearTimeout(timer); };
    }
    if (step === "verifying") {
      const timer = setTimeout(() => setStep("success"), 1400);
      return () => clearTimeout(timer);
    }
    if (step === "success") {
      const timer = setTimeout(() => {
        onSuccess();
        resetState();
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [step]);

  if (!isOpen) return null;

  const formatCardNumber = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const formatExpiry = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const detectCardType = (num: string): string => {
    const d = num.replace(/\s/g, "");
    if (d.startsWith("4")) return "Visa";
    if (/^5[1-5]/.test(d) || /^2[2-7]/.test(d)) return "Mastercard";
    if (d.startsWith("34") || d.startsWith("37")) return "Amex";
    if (d.startsWith("6")) return "Discover";
    return "";
  };

  const handlePay = () => setStep("processing");

  const resetState = () => {
    setMethod(null);
    setStep("select");
    setProgress(0);
    setCardNumber("");
    setExpiry("");
    setCvv("");
    setCardName("");
    setPhoneNumber("");
    setEmail("");
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const inputCls = "w-full h-11 border-[1.5px] border-input rounded-lg px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-background";

  const isMobileMoney = method === "mtn" || method === "orange" || method === "fapshi";
  const isEmailMethod = method === "paypal" || method === "google_pay" || method === "stripe";
  const isCard = method === "card";

  const canSubmit = () => {
    if (isCard) return cardNumber.replace(/\s/g, "").length === 16 && expiry.length === 5 && cvv.length >= 3 && cardName.length > 0;
    if (isMobileMoney) return phoneNumber.replace(/\D/g, "").length >= 9;
    if (isEmailMethod) return email.includes("@");
    return false;
  };

  const selectedMethod = METHODS.find(m => m.id === method);
  const cardType = detectCardType(cardNumber);

  return (
    <div className="fixed inset-0 z-[1000] bg-foreground/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={handleClose}>
      <div className="w-full max-w-md bg-card rounded-2xl shadow-2xl overflow-hidden animate-in fade-in-0 zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b bg-muted/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              {step === "success" ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              ) : step === "processing" || step === "verifying" ? (
                <Loader2 className="w-5 h-5 text-primary animate-spin" />
              ) : (
                <Lock className="w-5 h-5 text-primary" />
              )}
            </div>
            <div>
              <h2 className="font-heading font-bold text-base text-card-foreground leading-tight">
                {step === "success" ? "Payment Successful" : step === "verifying" ? "Verifying..." : step === "processing" ? "Processing..." : step === "form" ? "Payment Details" : "Checkout"}
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-[220px]">{eventTitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-lg font-heading font-extrabold text-primary">${amount.toFixed(2)}</span>
            {step !== "processing" && step !== "verifying" && step !== "success" && (
              <button onClick={handleClose} className="bg-transparent border-none text-muted-foreground hover:text-foreground p-1.5 rounded-lg hover:bg-muted transition-colors">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        <div className="p-5">
          {/* Step 1: Select method */}
          {step === "select" && (
            <div className="flex flex-col gap-3">
              <p className="text-sm text-muted-foreground font-medium mb-1">Select payment method</p>
              <div className="grid grid-cols-2 gap-2.5">
                {METHODS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => { setMethod(m.id); setStep("form"); }}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border-[1.5px] ${m.color} hover:scale-[1.02] hover:shadow-md transition-all cursor-pointer bg-transparent font-heading font-semibold text-sm group`}
                  >
                    <div className={`w-9 h-9 rounded-lg bg-background/80 flex items-center justify-center shadow-sm group-hover:shadow transition-shadow`}>
                      <m.Icon className={`w-4.5 h-4.5 ${m.accent}`} />
                    </div>
                    <span className="text-card-foreground">{m.label}</span>
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-center gap-1.5 mt-3 text-muted-foreground">
                <Shield className="w-3.5 h-3.5" />
                <span className="text-[11px]">256-bit SSL encrypted · PCI DSS compliant</span>
              </div>
            </div>
          )}

          {/* Step 2: Payment form */}
          {step === "form" && selectedMethod && (
            <div className="flex flex-col gap-3">
              <button onClick={() => { setStep("select"); setMethod(null); }} className="flex items-center gap-1 text-xs text-primary hover:underline bg-transparent border-none cursor-pointer font-heading self-start mb-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Change method
              </button>

              <div className="flex items-center gap-3 bg-muted/40 rounded-xl p-3.5 border border-border/50">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${selectedMethod.color}`}>
                  <selectedMethod.Icon className={`w-5 h-5 ${selectedMethod.accent}`} />
                </div>
                <div>
                  <span className="font-heading font-semibold text-sm text-card-foreground block">{selectedMethod.label}</span>
                  <span className="text-xs text-muted-foreground">Secure payment</span>
                </div>
              </div>

              {isCard && (
                <>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-muted-foreground font-semibold">Cardholder Name</label>
                    <input value={cardName} onChange={(e) => setCardName(e.target.value)} className={inputCls} placeholder="John Doe" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <label className="text-xs text-muted-foreground font-semibold">Card Number</label>
                      {cardType && <span className="text-[10px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded">{cardType}</span>}
                    </div>
                    <div className="relative">
                      <input value={cardNumber} onChange={(e) => setCardNumber(formatCardNumber(e.target.value))} className={`${inputCls} pl-10`} placeholder="1234 5678 9012 3456" />
                      <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs text-muted-foreground font-semibold">Expiry</label>
                      <input value={expiry} onChange={(e) => setExpiry(formatExpiry(e.target.value))} className={inputCls} placeholder="MM/YY" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs text-muted-foreground font-semibold">CVV</label>
                      <div className="relative">
                        <input value={cvv} onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))} className={`${inputCls} pr-8`} placeholder="123" type="password" />
                        <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {isMobileMoney && (
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-muted-foreground font-semibold">
                    {method === "mtn" ? "MTN" : method === "orange" ? "Orange" : "Fapshi"} Phone Number
                  </label>
                  <div className="relative">
                    <input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value.replace(/[^\d+\s-]/g, "").slice(0, 15))} className={`${inputCls} pl-10`} placeholder="+237 6XX XXX XXX" />
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex items-start gap-2 mt-2 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-700">You'll receive a payment prompt on your phone. Approve it to complete payment.</p>
                  </div>
                </div>
              )}

              {isEmailMethod && (
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-muted-foreground font-semibold">
                    {method === "paypal" ? "PayPal" : method === "google_pay" ? "Google" : "Stripe"} Email
                  </label>
                  <div className="relative">
                    <input value={email} onChange={(e) => setEmail(e.target.value)} className={`${inputCls} pl-10`} placeholder="you@example.com" type="email" />
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              )}

              {/* Amount summary */}
              <div className="bg-muted/40 rounded-xl p-4 mt-2 border border-border/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground">Subtotal</span>
                  <span className="text-sm text-card-foreground">${amount.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground">Processing fee</span>
                  <span className="text-sm text-card-foreground">$0.00</span>
                </div>
                <div className="h-px bg-border my-2" />
                <div className="flex items-center justify-between">
                  <span className="text-sm font-heading font-bold text-card-foreground">Total</span>
                  <span className="text-xl font-heading font-extrabold text-card-foreground">${amount.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handlePay}
                disabled={!canSubmit()}
                className="w-full h-12 bg-primary text-primary-foreground border-none rounded-xl font-heading text-sm font-bold mt-1 hover:brightness-110 transition-all disabled:opacity-40 flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
              >
                <Lock className="w-4 h-4" />
                Pay ${amount.toFixed(2)}
              </button>

              <div className="flex items-center justify-center gap-1.5 mt-1">
                <Shield className="w-3 h-3 text-muted-foreground" />
                <p className="text-[10px] text-muted-foreground">Secured with 256-bit SSL encryption</p>
              </div>
            </div>
          )}

          {/* Step 3: Processing */}
          {step === "processing" && (
            <div className="flex flex-col items-center justify-center py-10 gap-5">
              <div className="relative">
                <div className="w-20 h-20 rounded-full border-4 border-primary/20 flex items-center justify-center">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                </div>
              </div>
              <div className="text-center">
                <p className="font-heading font-bold text-card-foreground mb-1">Processing Payment</p>
                <p className="text-xs text-muted-foreground">Connecting to payment gateway...</p>
              </div>
              <div className="w-full max-w-[240px]">
                <Progress value={Math.min(progress, 100)} className="h-2" />
                <p className="text-[10px] text-muted-foreground text-center mt-2">{Math.min(Math.round(progress), 100)}%</p>
              </div>
              <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                <Lock className="w-3 h-3" /> Do not close this window
              </p>
            </div>
          )}

          {/* Step 3b: Verifying */}
          {step === "verifying" && (
            <div className="flex flex-col items-center justify-center py-10 gap-5">
              <div className="w-20 h-20 rounded-full border-4 border-emerald-500/30 flex items-center justify-center">
                <Shield className="w-10 h-10 text-emerald-600 animate-pulse" />
              </div>
              <div className="text-center">
                <p className="font-heading font-bold text-card-foreground mb-1">Verifying Transaction</p>
                <p className="text-xs text-muted-foreground">Confirming with your bank...</p>
              </div>
            </div>
          )}

          {/* Step 4: Success */}
          {step === "success" && (
            <div className="flex flex-col items-center justify-center py-10 gap-4">
              <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600" />
              </div>
              <div className="text-center">
                <p className="font-heading font-bold text-lg text-card-foreground">Payment Successful!</p>
                <p className="text-sm text-muted-foreground mt-1">You're registered for <span className="font-semibold text-foreground">{eventTitle}</span></p>
              </div>
              <div className="bg-muted/40 rounded-lg px-4 py-2 border border-border/50">
                <p className="text-xs text-muted-foreground">
                  Transaction ID: <span className="font-mono font-semibold text-foreground">TXN-{Date.now().toString(36).toUpperCase()}</span>
                </p>
              </div>
              <p className="text-[10px] text-muted-foreground">A confirmation email has been sent to your inbox</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
