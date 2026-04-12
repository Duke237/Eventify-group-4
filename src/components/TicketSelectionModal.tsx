import { useState } from "react";
import { X, Minus, Plus, Ticket } from "lucide-react";

export interface TicketTier {
  id: string;
  name: string;
  price: number;
  description?: string;
  maxQty: number;
}

interface TicketSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProceed: (selections: { tier: TicketTier; qty: number }[]) => void;
  eventTitle: string;
  tiers: TicketTier[];
}

const TicketSelectionModal = ({ isOpen, onClose, onProceed, eventTitle, tiers }: TicketSelectionModalProps) => {
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    Object.fromEntries(tiers.map((t) => [t.id, 0]))
  );

  if (!isOpen) return null;

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => {
      const tier = tiers.find((t) => t.id === id);
      const next = Math.max(0, Math.min((prev[id] || 0) + delta, tier?.maxQty || 10));
      return { ...prev, [id]: next };
    });
  };

  const subtotal = tiers.reduce((sum, t) => sum + t.price * (quantities[t.id] || 0), 0);
  const totalTickets = Object.values(quantities).reduce((a, b) => a + b, 0);

  const handleProceed = () => {
    const selections = tiers
      .filter((t) => (quantities[t.id] || 0) > 0)
      .map((t) => ({ tier: t, qty: quantities[t.id] }));
    onProceed(selections);
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div>
            <h2 className="font-heading font-bold text-lg text-[#2D2C3C]">Select Tickets</h2>
            <p className="text-xs text-[#5A5A5A] mt-0.5">{eventTitle}</p>
          </div>
          <button onClick={onClose} className="text-[#A9A9A9] hover:text-[#2D2C3C] p-1 rounded-md bg-transparent border-none">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Ticket Tiers */}
        <div className="p-5 flex flex-col gap-3 max-h-[50vh] overflow-y-auto">
          {tiers.map((tier) => (
            <div key={tier.id} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-[#FFE047]/50 transition-colors bg-[#F5F5F8]">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Ticket className="w-4 h-4 text-[#4539B4]" />
                  <span className="font-heading font-semibold text-sm text-[#2D2C3C]">{tier.name}</span>
                </div>
                {tier.description && <p className="text-xs text-[#5A5A5A] mt-1">{tier.description}</p>}
                <p className="font-heading font-bold text-sm text-[#4539B4] mt-1">
                  {tier.price === 0 ? "Free" : `$${tier.price.toFixed(2)}`}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQty(tier.id, -1)}
                  disabled={(quantities[tier.id] || 0) === 0}
                  className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center bg-white text-[#2D2C3C] disabled:opacity-30 hover:border-[#FFE047] transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center font-heading font-bold text-sm text-[#2D2C3C]">
                  {quantities[tier.id] || 0}
                </span>
                <button
                  onClick={() => updateQty(tier.id, 1)}
                  disabled={(quantities[tier.id] || 0) >= tier.maxQty}
                  className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center bg-white text-[#2D2C3C] disabled:opacity-30 hover:border-[#FFE047] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-gray-100 bg-[#F5F5F8]/50">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-[#5A5A5A]">{totalTickets} ticket{totalTickets !== 1 ? "s" : ""} selected</span>
            <span className="font-heading font-bold text-lg text-[#2D2C3C]">${subtotal.toFixed(2)}</span>
          </div>
          <button
            onClick={handleProceed}
            disabled={totalTickets === 0}
            className="w-full h-12 bg-[#FFE047] text-[#2B293D] border-none rounded-xl font-heading font-bold text-sm hover:brightness-95 transition-all disabled:opacity-40"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default TicketSelectionModal;
