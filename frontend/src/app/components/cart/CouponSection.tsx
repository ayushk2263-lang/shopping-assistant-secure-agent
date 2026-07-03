"use client";

import { useState } from "react";
import { Ticket, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CouponState } from "./types";

interface CouponSectionProps {
  coupon: CouponState;
  onApplyCoupon: (code: string) => Promise<void>;
  disabled?: boolean;
}

/**
 * Renders the Coupon application input, handling ready, applying, applied, invalid, and expired states.
 *
 * @param props - CouponSectionProps object containing coupon state and action handler.
 */
export default function CouponSection({
  coupon,
  onApplyCoupon,
  disabled = false,
}: CouponSectionProps) {
  const [code, setCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || coupon.status === "applying") return;
    onApplyCoupon(code);
  };

  const isApplying = coupon.status === "applying";
  const isApplied = coupon.status === "applied";

  return (
    <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-grow">
          <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            disabled={isApplying || isApplied || disabled}
            placeholder="Discount code (e.g. WELCOME50)"
            aria-label="Enter coupon discount code"
            className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-60 transition-all duration-150"
          />
        </div>
        <button
          type="submit"
          disabled={isApplying || isApplied || !code.trim() || disabled}
          aria-label="Apply coupon code"
          className="px-4 py-2 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400 font-bold text-xs rounded-xl transition-all duration-200 shrink-0"
        >
          {isApplying ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : isApplied ? (
            "Applied ✓"
          ) : (
            "Apply"
          )}
        </button>
      </form>

      {/* Smooth transition message box */}
      <AnimatePresence mode="wait">
        {coupon.message && (
          <motion.p
            key={coupon.status}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className={`text-[11px] font-medium mt-2 flex items-center gap-1 ${
              coupon.status === "applied"
                ? "text-emerald-700 dark:text-emerald-400"
                : coupon.status === "applying"
                ? "text-indigo-600 dark:text-indigo-400"
                : "text-rose-700 dark:text-rose-400"
            }`}
          >
            {coupon.message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
