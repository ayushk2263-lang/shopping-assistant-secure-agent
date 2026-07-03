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
    { label: "Items Total", value: data.subtotal, isDiscount: false },
    { label: "Estimated Tax (8%)", value: data.tax, isDiscount: false },
    {
      label: "Shipping",
      value: data.shipping,
      isDiscount: false,
      textOverride: data.shipping === 0 ? "Free" : undefined,
    },
    { label: "Discount", value: data.discountAmount, isDiscount: true },
  ];

  return (
    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200 space-y-3">
      <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
        Order Summary
      </h3>

      <div className="space-y-2 border-b border-slate-100 dark:border-slate-850 pb-3">
        {summaryItems.map((item, idx) => (
          <div key={idx} className="flex justify-between items-center text-xs">
            <span className="text-slate-500 dark:text-slate-400">{item.label}</span>
            <div className="font-mono font-semibold relative h-4 overflow-hidden min-w-[50px] text-right">
              <AnimatePresence mode="wait">
                <motion.span
                  key={item.value}
                  initial={{ y: 6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -6, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className={`absolute inset-0 flex items-center justify-end ${
                    item.isDiscount && item.value > 0
                      ? "text-emerald-600 dark:text-emerald-400 font-bold"
                      : "text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {item.isDiscount && item.value > 0 ? "-" : ""}
                  {item.textOverride || formatPrice(item.value)}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center pt-1">
        <span className="text-sm font-bold text-slate-800 dark:text-white">
          Final Total
        </span>
        <div className="font-mono font-extrabold text-sm text-indigo-600 dark:text-indigo-400 relative h-5 overflow-hidden min-w-[70px] text-right">
          <AnimatePresence mode="wait">
            <motion.span
              key={data.finalTotal}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-0 flex items-center justify-end"
            >
              {formatPrice(data.finalTotal)}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
