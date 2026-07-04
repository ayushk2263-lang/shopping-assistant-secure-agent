"use client";

import { ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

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
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex flex-col items-center justify-center py-12 px-6 text-center border border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/20 rounded-2xl backdrop-blur-md shadow-xs transition-all duration-300"
    >
      {/* Icon Frame with pulsing visual effect */}
      <div className="relative mb-5 group">
        <div className="absolute -inset-2 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full blur-md opacity-20 dark:opacity-30 group-hover:opacity-40 animate-pulse transition-opacity duration-300" />
        <div className="relative w-16 h-16 rounded-full bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-100 dark:border-indigo-900/30 shadow-xs">
          <ShoppingBag className="w-6.5 h-6.5" />
        </div>
      </div>

      <h4 className="text-sm font-extrabold text-slate-800 dark:text-white tracking-tight mb-2">
        Your cart is empty
      </h4>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed max-w-[220px] mb-6">
        Ask your AI assistant to recommend products or sync your cart preset.
      </p>

      <button
        onClick={onContinueShopping}
        disabled={disabled}
        aria-label="Refill cart with preset products"
        className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-100 dark:disabled:bg-slate-800 text-white disabled:text-slate-400 dark:disabled:text-slate-500 font-bold text-xs rounded-xl shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
      >
        Sync Preset Cart
      </button>
    </motion.div>
  );
}
