"use client";

import { useState } from "react";
import { Ticket, Loader2, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CouponState } from "./types";
import { formatPrice } from "./useCart";

interface CouponSectionProps {
  coupon: CouponState;
  onApplyCoupon: (code: string) => Promise<void>;
  disabled?: boolean;
  subtotal: number;
}

/**
 * Renders the Coupon application input, handling ready, applying, applied, invalid, and expired states.
 *
 * @param props - CouponSectionProps object containing coupon state, action handler, and subtotal.
 */
export default function CouponSection({
  coupon,
  onApplyCoupon,
  disabled = false,
  subtotal,
}: CouponSectionProps) {
  const [code, setCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || coupon.status === "applying") return;
    onApplyCoupon(code.trim());
  };

  const isApplying = coupon.status === "applying";
  const isApplied = coupon.status === "applied";

  // Calculate direct savings
  const savings = isApplied ? subtotal * (coupon.discountPercent / 100) : 0;

  return (
    <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs transition-all duration-300">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-grow">
          <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            disabled={isApplying || isApplied || disabled}
            placeholder="Coupon code (e.g. WELCOME50)"
            aria-label="Enter coupon discount code"
            className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60 transition-all duration-200 font-medium"
          />
        </div>
        <button
          type="submit"
          disabled={isApplying || isApplied || !code.trim() || disabled}
          aria-label="Apply coupon code"
          className="px-4 py-2 bg-slate-900 dark:bg-slate-100 hover:bg-slate-850 dark:hover:bg-slate-200 text-white dark:text-slate-900 disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400 font-bold text-xs rounded-xl transition-all duration-200 shrink-0 cursor-pointer disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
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

      {/* Dynamic badges & savings metrics */}
      <AnimatePresence mode="wait">
        {coupon.message && (
          <motion.div
            key={coupon.status}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`mt-3 p-3 rounded-xl border flex items-center justify-between gap-3 text-xs leading-relaxed transition-all duration-300 ${
              coupon.status === "applied"
                ? "bg-emerald-500/5 dark:bg-emerald-950/10 border-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                : coupon.status === "applying"
                ? "bg-indigo-500/5 dark:bg-indigo-950/10 border-indigo-500/20 text-indigo-850 dark:text-indigo-300"
                : coupon.status === "expired"
                ? "bg-amber-500/5 dark:bg-amber-950/10 border-amber-500/20 text-amber-800 dark:text-amber-300"
                : "bg-rose-500/5 dark:bg-rose-950/10 border-rose-500/20 text-rose-800 dark:text-rose-300"
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              {coupon.status === "applied" && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              )}
              {coupon.status === "applying" && (
                <Loader2 className="w-4 h-4 text-indigo-650 dark:text-indigo-400 animate-spin shrink-0" />
              )}
              {coupon.status === "expired" && (
                <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              )}
              {coupon.status === "invalid" && (
                <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-455 shrink-0" />
              )}

              <div className="flex flex-col">
                <span className="text-[10px] font-extrabold uppercase tracking-widest leading-none mb-0.5">
                  {coupon.status === "applied" && "Active"}
                  {coupon.status === "applying" && "Validating"}
                  {coupon.status === "expired" && "Expired"}
                  {coupon.status === "invalid" && "Invalid Code"}
                </span>
                <span className="font-medium truncate max-w-[160px] text-[11px] text-slate-600 dark:text-slate-350">
                  {coupon.message}
                </span>
              </div>
            </div>

            {isApplied && savings > 0 && (
              <div className="flex flex-col items-end shrink-0">
                <span className="text-[9px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold leading-none mb-0.5">Savings</span>
                <span className="font-black text-emerald-600 dark:text-emerald-450 font-mono text-[11px]">
                  -{formatPrice(savings)} ({coupon.discountPercent}%)
                </span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
