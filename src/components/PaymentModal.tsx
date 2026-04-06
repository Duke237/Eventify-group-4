import { useState } from "react";
import { X, CreditCard, Smartphone, Loader2, CheckCircle2 } from "lucide-react";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  eventTitle: string;
  amount: number;
}

type PaymentMethod = "card" | "google_pay" | "paypal" | "stripe" | "mtn" | "orange" | "fapshi";

const METHODS: { id: PaymentMethod; label: string; icon: string; color: string }[] = [
  { id: "card", label: "Virtual Card", icon: "💳", color: "bg-blue-500/10 border-blue-500/30 text-blue-700" },
  { id: "google_pay", label: "Google Pay", icon: "🅖", color: "bg-white border-gray-300 text-gray-800" },
  { id: "paypal", label: "PayPal", icon: "🅿️", color: "bg-yellow-50 border-yellow-400/50 text-blue-800" },
  { id: "stripe", label: "Stripe", icon: "⚡", color: "bg-purple-50 border-purple-400/40 text-purple-800" },
  { id: "mtn", label: "MTN MoMo", icon: "📱", color: "bg-yellow-400/15 border-yellow-500/40 text-yellow-800" },
  { id: "orange", label: "Orange Money", icon: "📲", color: "bg-orange-50 border-orange-400/40 text-orange-800" },
  { id: "fapshi", label: "Fapshi", icon: "🏦", color: "bg-green-50 border-green-400/40 text-green-800" },
];

const PaymentModal = ({ isOpen, onClose, onSuccess, eventTitle, amount }: PaymentModalProps) => {
  const [method, setMethod] = useState<PaymentMethod | null>(null);
  const [step, setStep] = useState<"select" | "form" | "processing" | "success">("select");

  // Card fields
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");

  // Mobile money fields
  const [phoneNumber, setPhoneNumber] = useState("");

  // PayPal / email fields
  const [email, setEmail] = useState("");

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

  const handlePay = () => {
    setStep("processing");
    setTimeout(() => {
      setStep("success");
      setTimeout(() => {
        onSuccess();
        resetState();
      }, 1500);
    }, 2000);
  };

  const resetState = () => {
    setMethod(null);
    setStep("select");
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

  const inputCls = "w-full h-11 border-[1.5px] border-input rounded-lg px-3 text-sm text-foreground outline-none focus:border-primary transition-colors bg-background";

  const isMobileMoney = method === "mtn" || method === "orange" || method === "fapshi";
  const isEmailMethod = method === "paypal" || method === "google_pay" || method === "stripe";
  const isCard = method === "card";

  const canSubmit = () => {
    if (isCard) return cardNumber.replace(/\s/g, "").length === 16 && expiry.length === 5 && cvv.length >= 3 && cardName.length > 0;
    if (isMobileMoney) return phoneNumber.replace(/\D/g, "").length >= 9;
    if (isEmailMethod) return email.includes("@");
    return false;
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-foreground/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={handleClose}>
      <div className="w-full max-w-md bg-card rounded-2xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b">
          <div>
            <h2 className="font-heading font-bold text-lg text-card-foreground">
              {step === "success" ? "Payment Successful" : step === "processing" ? "Processing..." : step === "form" ? "Enter Details" : "Choose Payment"}
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">{eventTitle} · <span className="font-bold text-primary">${amount}</span></p>
          </div>
          {step !== "processing" && step !== "success" && (
            <button onClick={handleClose} className="bg-transparent border-none text-muted-foreground hover:text-foreground p-1 rounded-md">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="p-5">
          {/* Step 1: Select method */}
          {step === "select" && (
            <div className="grid grid-cols-2 gap-2.5">
              {METHODS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => { setMethod(m.id); setStep("form"); }}
                  className={`flex items-center gap-2.5 p-3.5 rounded-xl border-[1.5px] ${m.color} hover:scale-[1.02] transition-all cursor-pointer bg-transparent font-heading font-semibold text-sm`}
                >
                  <span className="text-xl">{m.icon}</span>
                  {m.label}
                </button>
              ))}
            </div>
          )}

          {/* Step 2: Payment form */}
          {step === "form" && (
            <div className="flex flex-col gap-3">
              <button onClick={() => { setStep("select"); setMethod(null); }} className="text-xs text-primary hover:underline bg-transparent border-none cursor-pointer font-heading self-start mb-1">
                ← Change payment method
              </button>

              <div className="flex items-center gap-2 bg-muted/50 rounded-lg p-3 mb-1">
                <span className="text-lg">{METHODS.find(m => m.id === method)?.icon}</span>
                <span className="font-heading font-semibold text-sm text-card-foreground">{METHODS.find(m => m.id === method)?.label}</span>
              </div>

              {isCard && (
                <>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-muted-foreground font-semibold">Cardholder Name</label>
                    <input value={cardName} onChange={(e) => setCardName(e.target.value)} className={inputCls} placeholder="John Doe" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-muted-foreground font-semibold">Card Number</label>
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
                      <input value={cvv} onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))} className={inputCls} placeholder="123" type="password" />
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
                    <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">You'll receive a payment prompt on your phone.</p>
                </div>
              )}

              {isEmailMethod && (
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-muted-foreground font-semibold">
                    {method === "paypal" ? "PayPal" : method === "google_pay" ? "Google" : "Stripe"} Email
                  </label>
                  <input value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} placeholder="you@example.com" type="email" />
                </div>
              )}

              {/* Amount summary */}
              <div className="bg-muted/50 rounded-xl p-4 mt-2 flex items-center justify-between">
                <span className="text-sm text-muted-foreground font-heading">Total</span>
                <span className="text-xl font-heading font-extrabold text-card-foreground">${amount.toFixed(2)}</span>
              </div>

              <button
                onClick={handlePay}
                disabled={!canSubmit()}
                className="w-full h-12 bg-secondary text-secondary-foreground border-none rounded-lg font-heading text-base font-bold mt-1 hover:brightness-95 transition-all disabled:opacity-40 flex items-center justify-center gap-2"
              >
                Pay ${amount.toFixed(2)}
              </button>

              <p className="text-[10px] text-muted-foreground text-center mt-1">
                🔒 Your payment is secure and encrypted. This is a demo transaction.
              </p>
            </div>
          )}

          {/* Step 3: Processing */}
          {step === "processing" && (
            <div className="flex flex-col items-center justify-center py-12 gap-4">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
              <p className="font-heading font-semibold text-card-foreground">Processing your payment...</p>
              <p className="text-xs text-muted-foreground">Please don't close this window</p>
            </div>
          )}

          {/* Step 4: Success */}
          {step === "success" && (
            <div className="flex flex-col items-center justify-center py-12 gap-4">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <p className="font-heading font-bold text-lg text-card-foreground">Payment Successful!</p>
              <p className="text-sm text-muted-foreground text-center">You're registered for {eventTitle}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
