"use client";

import { motion, AnimatePresence } from "framer-motion";
import { OrderSummaryData } from "./types";
import { formatPrice } from "./useCart";

interface OrderSummaryProps {
  data: OrderSummaryData;
}

/**
 * Renders the billing summary panel with animated numerical value changes.
 *
 * @param props - OrderSummaryProps object containing subtotal, tax, shipping, discount, and final total.
 */
export default function OrderSummary({ data }: OrderSummaryProps) {
  const summaryItems = [
    { label: "Subtotal", value: data.subtotal, isDiscount: false },
    { label: "Estimated Tax (8%)", value: data.tax, isDiscount: false },
    {
      label: "Shipping",
      value: data.shipping,
      isDiscount: false,
      textOverride: data.shipping === 0 ? "Free" : undefined,
    },
    { label: "Discount Applied", value: data.discountAmount, isDiscount: true },
  ];

  return (
    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs transition-all duration-300 space-y-4">
      <h3 className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
        Order Summary
      </h3>

      <div className="space-y-3 pb-3 border-b border-slate-100 dark:border-slate-800/50">
        {summaryItems.map((item, idx) => {
          // Only show discount row if there actually is a discount
          if (item.isDiscount && item.value <= 0) return null;

          return (
            <div key={idx} className="flex justify-between items-center text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-medium">
                {item.label}
              </span>
              <div className="font-mono font-bold relative h-4 overflow-hidden min-w-[70px] text-right">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={item.value}
                    initial={{ y: 6, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -6, opacity: 0 }}
                    transition={{ duration: 0.12 }}
                    className={`absolute inset-0 flex items-center justify-end ${
                      item.isDiscount
                        ? "text-emerald-600 dark:text-emerald-400 font-extrabold"
                        : "text-slate-700 dark:text-slate-350"
                    }`}
                  >
                    {item.isDiscount ? "-" : ""}
                    {item.textOverride || formatPrice(item.value)}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between items-center bg-slate-50/70 dark:bg-slate-950/40 px-3 py-2.5 rounded-xl border border-slate-150/50 dark:border-slate-850/60">
        <span className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">
          Total Payable
        </span>
        <div className="font-mono font-black text-sm text-indigo-600 dark:text-indigo-400 relative h-5 overflow-hidden min-w-[85px] text-right">
          <AnimatePresence mode="wait">
            <motion.span
              key={data.finalTotal}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="absolute inset-0 flex items-center justify-end font-extrabold"
            >
              {formatPrice(data.finalTotal)}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
