"use client";

import { ShoppingBag } from "lucide-react";

interface EmptyCartProps {
  onContinueShopping: () => void;
  disabled?: boolean;
}

/**
 * Renders the empty state layout for the shopping cart with guidance text and action triggers.
 *
 * @param props - EmptyCartProps containing the refill action handler.
 */
export default function EmptyCart({
  onContinueShopping,
  disabled = false,
}: EmptyCartProps) {
  return (
    <div className="flex flex-col items-center justify-center py-10 px-4 text-center border border-slate-200 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/40 rounded-2xl p-6 backdrop-blur-md shadow-sm transition-colors duration-200">
      {/* Icon Frame */}
      <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 flex items-center justify-center mb-4 border border-slate-200/40 dark:border-slate-700/40">
        <ShoppingBag className="w-5 h-5" />
      </div>

      <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-1.5">
        Your cart is empty
      </h4>

      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mb-5">
        Ask the AI to recommend products or browse available items.
      </p>

      <button
        onClick={onContinueShopping}
        disabled={disabled}
        aria-label="Refill cart with preset products"
        className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-600/10 hover:shadow-indigo-500/20 active:translate-y-0.5 transition-all duration-200 disabled:opacity-50"
      >
        Continue Shopping
      </button>
    </div>
  );
}
