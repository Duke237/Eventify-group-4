import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, CreditCard, Lock, ShieldCheck, Ticket, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as { eventTitle?: string; selections?: { tier: { name: string; price: number }; qty: number }[]; total?: number } | null;

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const selections = state?.selections || [];
  const subtotal = selections.reduce((s, i) => s + i.tier.price * i.qty, 0);
  const fee = subtotal * 0.05;
  const total = state?.total || subtotal + fee;

  const formatCard = (v: string) => v.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim().slice(0, 19);
  const formatExpiry = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const handlePurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 2500));
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar onOpenAuth={() => {}} onCreateEvent={() => {}} />
        <div className="flex-1 flex items-center justify-center p-5">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="font-heading font-bold text-2xl text-foreground mb-2">Payment Successful!</h1>
            <p className="text-muted-foreground text-sm mb-2">Your tickets for <strong>{state?.eventTitle}</strong> have been confirmed.</p>
            <p className="text-xs text-muted-foreground mb-6">Transaction ID: TXN-{Date.now().toString(36).toUpperCase()}</p>
            <div className="flex flex-col gap-2">
              <button onClick={() => navigate("/my-tickets")} className="w-full h-11 bg-secondary text-primary border-none rounded-xl font-heading font-bold text-sm hover:brightness-95 transition-all">
                View My Tickets
              </button>
              <button onClick={() => navigate("/")} className="w-full h-11 bg-transparent border border-gray-200 text-foreground rounded-xl font-heading font-semibold text-sm hover:bg-gray-50 transition-colors">
                Back to Events
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const inputCls = "w-full h-11 bg-muted border border-border rounded-lg px-4 text-sm text-foreground outline-none focus:border-secondary transition-colors placeholder:text-muted-foreground";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar onOpenAuth={() => {}} onCreateEvent={() => {}} />

      <div className="flex-1 max-w-5xl mx-auto w-full px-5 py-10">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm font-heading mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>

        <h1 className="font-heading font-bold text-2xl text-foreground mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
          {/* Form */}
          <form onSubmit={handlePurchase} className="flex flex-col gap-6">
            {/* Contact */}
            <div>
              <h2 className="font-heading font-semibold text-foreground text-base mb-4">Contact Information</h2>
              <div className="flex flex-col gap-3">
                <input value={fullName} onChange={(e) => setFullName(e.target.value)} required placeholder="Full Name" className={inputCls} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="Email Address" className={inputCls} />
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone Number" className={inputCls} />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div>
              <h2 className="font-heading font-semibold text-foreground text-base mb-4 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-secondary" /> Payment Details
              </h2>
              <div className="flex flex-col gap-3">
                <input value={cardNumber} onChange={(e) => setCardNumber(formatCard(e.target.value))} required placeholder="Card Number" maxLength={19} className={inputCls} />
                <div className="grid grid-cols-2 gap-3">
                  <input value={expiry} onChange={(e) => setExpiry(formatExpiry(e.target.value))} required placeholder="MM/YY" maxLength={5} className={inputCls} />
                  <input value={cvv} onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))} required placeholder="CVV" maxLength={4} type="password" className={inputCls} />
                </div>
              </div>
            </div>

            <button type="submit" disabled={processing} className="w-full h-12 bg-secondary text-primary border-none rounded-xl font-heading font-bold text-sm hover:brightness-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
              {processing ? "Processing..." : `Complete Purchase — $${total.toFixed(2)}`}
            </button>

            <div className="flex items-center justify-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-1.5 text-xs"><Lock className="w-3.5 h-3.5" /> SSL Secured</div>
              <div className="flex items-center gap-1.5 text-xs"><ShieldCheck className="w-3.5 h-3.5" /> PCI Compliant</div>
            </div>
          </form>

          {/* Order Summary Sidebar */}
          <div className="bg-muted rounded-2xl p-6 h-fit lg:sticky lg:top-24">
            <h3 className="font-heading font-bold text-foreground text-base mb-1">Order Summary</h3>
            <p className="text-xs text-muted-foreground mb-4">{state?.eventTitle}</p>

            <div className="flex flex-col gap-2 mb-4">
              {selections.map((s, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-foreground">
                    <Ticket className="w-3.5 h-3.5 text-secondary" />
                    <span>{s.tier.name} × {s.qty}</span>
                  </div>
                  <span className="text-foreground font-heading font-semibold">${(s.tier.price * s.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-3 flex flex-col gap-1.5 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Service fee</span><span>${fee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-heading font-bold text-lg text-foreground pt-2 border-t border-border mt-1">
                <span>Total</span><span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CheckoutPage;
