import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  CreditCard, 
  Package, 
  Sparkles, 
  ArrowRight,
  Truck
} from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  discountAmount: number;
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  discountAmount,
  onClearCart
}) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [name, setName] = useState('Alexander Vance');
  const [email, setEmail] = useState('alexander.vance@example.com');
  const [address, setAddress] = useState('740 Park Avenue, Suite 12B, New York, NY 10021');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 300 ? 0 : 25;
  const total = Math.max(0, subtotal - discountAmount + shipping);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden text-zinc-100 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <h2 className="font-serif font-bold text-xl text-zinc-100">
              AURA Concierge Checkout
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {isSubmitted ? (
            /* Order Confirmation View */
            <div className="py-12 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <span className="text-xs font-mono uppercase text-amber-400 tracking-widest block">
                  Order Confirmed • #AUR-{Math.floor(100000 + Math.random() * 900000)}
                </span>
                <h3 className="text-2xl font-serif font-bold text-zinc-100">
                  Thank You, {name}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Your bespoke menswear ensemble is being prepared in custom cedar-scented garment packaging with complimentary brass hangers and brass garment clips.
                </p>
              </div>

              {/* AI Packing Note */}
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 max-w-md mx-auto text-left text-xs space-y-2">
                <div className="flex items-center gap-1.5 text-amber-400 font-mono font-bold uppercase text-[11px]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Stylist Packing Guarantee
                </div>
                <p className="text-zinc-300 leading-relaxed">
                  Every item is steam-pressed and inspected before dispatch. Tracking details sent to <strong className="text-zinc-100">{email}</strong>.
                </p>
              </div>

              <button
                onClick={onClose}
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Return to Store Catalog
              </button>
            </div>
          ) : (
            /* Checkout Form View */
            <form onSubmit={handleSubmitOrder} className="space-y-6">
              
              {/* Shipping Details */}
              <div className="space-y-4">
                <h3 className="text-sm font-serif font-bold text-zinc-100 uppercase tracking-wider border-b border-zinc-800 pb-2">
                  1. Shipping & Concierge Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-zinc-400 block font-mono">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-zinc-400 block font-mono">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <label className="text-zinc-400 block font-mono">Delivery Address</label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-3">
                <h3 className="text-sm font-serif font-bold text-zinc-100 uppercase tracking-wider border-b border-zinc-800 pb-2">
                  2. Payment Method
                </h3>

                <div className="p-4 rounded-xl bg-zinc-950 border border-amber-500/40 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-amber-400" />
                    <div>
                      <span className="font-bold text-zinc-200 block">Encrypted Express Checkout</span>
                      <span className="text-[11px] text-zinc-400">Card ending in •••• 8842</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 rounded font-mono text-[10px]">
                    256-Bit SSL
                  </span>
                </div>
              </div>

              {/* Order Summary */}
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                  <span className="text-zinc-200 font-mono">${subtotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-amber-400">
                    <span>Discount</span>
                    <span className="font-mono">-${discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-400">
                  <span>Courier Express Delivery</span>
                  <span className="text-zinc-200 font-mono">{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-zinc-100 border-t border-zinc-800 pt-2">
                  <span>Total Amount</span>
                  <span className="text-amber-400 font-mono">${total}</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/20 active:scale-95"
              >
                Confirm Order & Dispatch • ${total}
                <ArrowRight className="w-4 h-4" />
              </button>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
