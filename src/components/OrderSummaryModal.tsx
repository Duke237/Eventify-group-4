import { useState } from "react";
import { X, ShieldCheck, Tag } from "lucide-react";
import type { TicketTier } from "./TicketSelectionModal";

interface OrderSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  selections: { tier: TicketTier; qty: number }[];
  eventTitle: string;
}

const OrderSummaryModal = ({ isOpen, onClose, onConfirm, selections, eventTitle }: OrderSummaryModalProps) => {
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoDiscount, setPromoDiscount] = useState(0);

  if (!isOpen) return null;

  const subtotal = selections.reduce((sum, s) => sum + s.tier.price * s.qty, 0);
  const serviceFee = subtotal * 0.05;
  const total = subtotal + serviceFee - promoDiscount;

  const applyPromo = () => {
    if (promoCode.toLowerCase() === "eventify10") {
      setPromoDiscount(subtotal * 0.1);
      setPromoApplied(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-heading font-bold text-lg text-[#2D2C3C]">Order Summary</h2>
          <button onClick={onClose} className="text-[#A9A9A9] hover:text-[#2D2C3C] p-1 rounded-md bg-transparent border-none">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          <p className="text-xs text-[#5A5A5A] mb-4">{eventTitle}</p>

          {/* Line items */}
          <div className="flex flex-col gap-2 mb-4">
            <div className="grid grid-cols-[1fr_40px_60px_70px] text-xs font-heading font-semibold text-[#A9A9A9] pb-2 border-b border-gray-100">
              <span>Ticket</span>
              <span className="text-center">Qty</span>
              <span className="text-right">Price</span>
              <span className="text-right">Total</span>
            </div>
            {selections.map((s) => (
              <div key={s.tier.id} className="grid grid-cols-[1fr_40px_60px_70px] text-sm text-[#2D2C3C] py-1.5">
                <span className="font-medium truncate">{s.tier.name}</span>
                <span className="text-center text-[#5A5A5A]">{s.qty}</span>
                <span className="text-right text-[#5A5A5A]">${s.tier.price.toFixed(2)}</span>
                <span className="text-right font-heading font-semibold">${(s.tier.price * s.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>

          {/* Promo code */}
          <div className="flex gap-2 mb-4">
            <div className="flex-1 relative">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A9A9A9]" />
              <input
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Promo code"
                disabled={promoApplied}
                className="w-full h-10 border border-gray-200 rounded-lg pl-9 pr-3 text-sm text-[#2D2C3C] outline-none focus:border-[#4539B4] transition-colors bg-[#F5F5F8]"
              />
            </div>
            <button
              onClick={applyPromo}
              disabled={!promoCode.trim() || promoApplied}
              className="px-4 h-10 text-sm font-heading font-semibold rounded-lg border border-[#4539B4] text-[#4539B4] bg-transparent hover:bg-[#4539B4]/5 disabled:opacity-40 transition-colors"
            >
              {promoApplied ? "Applied" : "Apply"}
            </button>
          </div>

          {/* Totals */}
          <div className="flex flex-col gap-1.5 pt-3 border-t border-gray-100 text-sm">
            <div className="flex justify-between text-[#5A5A5A]">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[#5A5A5A]">
              <span>Service fee</span>
              <span>${serviceFee.toFixed(2)}</span>
            </div>
            {promoApplied && (
              <div className="flex justify-between text-green-600">
                <span>Promo discount</span>
                <span>-${promoDiscount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between font-heading font-bold text-lg text-[#2D2C3C] pt-2 border-t border-gray-100 mt-1">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="p-5 border-t border-gray-100 bg-[#F5F5F8]/50">
          <button
            onClick={onConfirm}
            className="w-full h-12 bg-[#FFE047] text-[#2B293D] border-none rounded-xl font-heading font-bold text-sm hover:brightness-95 transition-all"
          >
            Confirm Order
          </button>
          <div className="flex items-center justify-center gap-1.5 mt-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#A9A9A9]" />
            <span className="text-xs text-[#A9A9A9]">Secure checkout · 256-bit SSL encryption</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummaryModal;
