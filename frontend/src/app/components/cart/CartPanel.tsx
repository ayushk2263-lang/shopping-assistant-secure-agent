"use client";

import { useMemo } from "react";
import { Loader2, Check, ShieldCheck, Cpu, Database, Key, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CartItem, CouponState, OrderSummaryData } from "./types";
import CartList from "./CartList";
import CouponSection from "./CouponSection";
import OrderSummary from "./OrderSummary";
import EmptyCart from "./EmptyCart";

interface CartPanelProps {
  items: CartItem[];
  coupon: CouponState;
  orderSummary: OrderSummaryData;
  isCheckoutLoading: boolean;
  isCheckoutSuccess: boolean;
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onApplyCoupon: (code: string) => Promise<void>;
  onCheckout: () => Promise<void>;
  onSyncCart: () => void;
  isBackendOnline: boolean;
  aiStatus: "connected" | "busy" | "offline" | "retrying";
  activeToolCall?: {
    name: string;
    status: "running" | "success" | "failed";
    details?: string;
  };
}

/**
 * CartPanel aggregates all sub-cart components (AI status card, products, coupon section, billing summary, checkout button).
 */
export default function CartPanel({
  items,
  coupon,
  orderSummary,
  isCheckoutLoading,
  isCheckoutSuccess,
  onUpdateQuantity,
  onRemoveItem,
  onApplyCoupon,
  onCheckout,
  onSyncCart,
  isBackendOnline,
  aiStatus,
  activeToolCall,
}: CartPanelProps) {
  const hasItems = items.length > 0;

  // Tool Execution Timeline derivation
  const timelineSteps = useMemo(() => {
    if (!activeToolCall) return [];

    const isRunning = activeToolCall.status === "running";
    const isSuccess = activeToolCall.status === "success";

    if (activeToolCall.name === "redeem_discount_code") {
      return [
        { label: "Reading Cart Items", status: "success" as const },
        {
          label: "Validating Coupon",
          status: isRunning ? ("active" as const) : isSuccess ? ("success" as const) : ("failed" as const),
        },
        {
          label: "Applying Discount",
          status: isRunning ? ("pending" as const) : isSuccess ? ("success" as const) : ("failed" as const),
        },
      ];
    }

    if (activeToolCall.name === "process_cart_checkout") {
      return [
        { label: "Reading Cart Items", status: "success" as const },
        {
          label: "Processing Checkout",
          status: isRunning ? ("active" as const) : isSuccess ? ("success" as const) : ("failed" as const),
        },
        {
          label: "Checkout Completed",
          status: isRunning ? ("pending" as const) : isSuccess ? ("success" as const) : ("failed" as const),
        },
      ];
    }

    if (activeToolCall.name === "get_active_cart") {
      return [
        { label: "Locating Active Cart", status: "success" as const },
        {
          label: "Reading Cart Items",
          status: isRunning ? ("active" as const) : isSuccess ? ("success" as const) : ("failed" as const),
        },
        {
          label: "Syncing Sidebar State",
          status: isRunning ? ("pending" as const) : isSuccess ? ("success" as const) : ("failed" as const),
        },
      ];
    }

    // Default fallback
    return [
      { label: "Reading Cart", status: "success" as const },
      {
        label: `Executing ${activeToolCall.name}`,
        status: isRunning ? ("active" as const) : isSuccess ? ("success" as const) : ("failed" as const),
      },
    ];
  }, [activeToolCall]);

  return (
    <div className="flex flex-col gap-4 md:h-auto h-full min-h-0">
      {/* Control Dashboard: AI Status & Secure Checkout */}
      <div className="grid grid-cols-2 gap-3 shrink-0 text-xs">
        {/* AI Status Card */}
        <div className="border border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/10 rounded-2xl p-3.5 backdrop-blur-md shadow-xs space-y-2.5 hover:border-slate-350 dark:hover:border-slate-700 transition-all duration-300">
          <h4 className="font-extrabold text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
            <Cpu className="w-3 h-3 text-indigo-500 dark:text-indigo-400" />
            AI Status
          </h4>
          <ul className="space-y-2 text-[10px] font-medium text-slate-600 dark:text-slate-350">
            {/* AI Connection State */}
            <li className="flex items-center gap-2">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  aiStatus === "connected"
                    ? "bg-emerald-400"
                    : aiStatus === "busy"
                    ? "bg-amber-400"
                    : aiStatus === "retrying"
                    ? "bg-blue-400"
                    : "hidden"
                }`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 ${
                  aiStatus === "connected"
                    ? "bg-emerald-500 shadow-[0_0_8px_#10b981]"
                    : aiStatus === "busy"
                    ? "bg-amber-500 shadow-[0_0_8px_#f59e0b]"
                    : aiStatus === "retrying"
                    ? "bg-blue-500 shadow-[0_0_8px_#3b82f6]"
                    : "bg-rose-500"
                }`}></span>
              </span>
              <span className="truncate uppercase font-bold text-[9px] tracking-wider text-slate-650 dark:text-slate-350">
                {aiStatus === "connected" && "Connected"}
                {aiStatus === "busy" && "Busy"}
                {aiStatus === "offline" && "Offline"}
                {aiStatus === "retrying" && "Retrying"}
              </span>
            </li>
            {/* Gemini Available */}
            <li className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-455 shrink-0" />
              <span>Gemini Ready</span>
            </li>
            {/* Session Status */}
            <li className="flex items-center gap-2">
              <Key className={`w-3.5 h-3.5 shrink-0 ${isBackendOnline ? "text-emerald-500" : "text-slate-400"}`} />
              <span>{isBackendOnline ? "Session Active" : "Local Sandbox"}</span>
            </li>
            {/* Sync Status */}
            <li className="flex items-center gap-2">
              <Database className={`w-3.5 h-3.5 shrink-0 ${items.length > 0 ? "text-emerald-500" : "text-slate-400"}`} />
              <span>{items.length > 0 ? "Cart Synced" : "Cart Empty"}</span>
            </li>
          </ul>
        </div>

        {/* Security Card */}
        <div className="border border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/10 rounded-2xl p-3.5 backdrop-blur-md shadow-xs space-y-2.5 hover:border-slate-350 dark:hover:border-slate-700 transition-all duration-300">
          <h4 className="font-extrabold text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
            Security Guard
          </h4>
          <ul className="space-y-1.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
            <li className="flex items-center gap-1.5">
              <span className="text-[10px] select-none">✔</span> Cart Integrity
            </li>
            <li className="flex items-center gap-1.5">
              <span className="text-[10px] select-none">✔</span> Coupon Shield
            </li>
            <li className="flex items-center gap-1.5">
              <span className="text-[10px] select-none">✔</span> Tool Sanitizer
            </li>
            <li className="flex items-center gap-1.5">
              <span className="text-[10px] select-none">✔</span> Session Checked
            </li>
            <li className="flex items-center gap-1.5">
              <span className="text-[10px] select-none">✔</span> Encrypted Flow
            </li>
          </ul>
        </div>
      </div>

      {/* Tool Execution Timeline */}
      <AnimatePresence>
        {activeToolCall && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="border border-indigo-100 dark:border-indigo-900/35 bg-indigo-50/10 dark:bg-indigo-950/5 rounded-2xl p-3.5 shadow-inner shrink-0 text-xs space-y-3.5 overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-[9px] text-indigo-600 dark:text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                <Loader2 className="w-3 h-3 animate-spin text-indigo-500" />
                Executing Tool
              </h4>
              <span className="text-[9px] font-black font-mono px-2 py-0.5 bg-indigo-500/10 dark:bg-indigo-400/10 text-indigo-600 dark:text-indigo-400 rounded-md border border-indigo-500/15 dark:border-indigo-400/15">
                {activeToolCall.name}
              </span>
            </div>

            <div className="relative border-l border-indigo-150/70 dark:border-indigo-900/40 ml-2 pl-4 space-y-3 pt-1 pb-1">
              {timelineSteps.map((step, idx) => (
                <div key={idx} className="relative flex items-center justify-between text-[10px]">
                  {/* Timeline dot */}
                  <span className={`absolute -left-[20.5px] w-2 h-2 rounded-full border flex items-center justify-center ${
                    step.status === "success"
                      ? "bg-emerald-500 border-emerald-100 dark:border-emerald-950 shadow-[0_0_6px_#10b981]"
                      : step.status === "active"
                      ? "bg-indigo-600 border-indigo-100 dark:border-indigo-950 animate-pulse"
                      : step.status === "failed"
                      ? "bg-rose-500 border-rose-100 dark:border-rose-950 shadow-[0_0_6px_#ef4444]"
                      : "bg-slate-200 dark:bg-slate-800 border-slate-100 dark:border-slate-900"
                  }`} />
                  <span className={`font-medium ${
                    step.status === "success"
                      ? "text-slate-650 dark:text-slate-350"
                      : step.status === "active"
                      ? "text-indigo-600 dark:text-indigo-400 font-bold"
                      : step.status === "failed"
                      ? "text-rose-600 dark:text-rose-455 font-bold"
                      : "text-slate-400 dark:text-slate-600"
                  }`}>
                    {step.label}
                  </span>

                  {/* Step status label */}
                  <span className={`text-[8px] font-black uppercase tracking-wider font-mono px-1.5 py-0.5 rounded ${
                    step.status === "success"
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : step.status === "active"
                      ? "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400"
                      : step.status === "failed"
                      ? "bg-rose-500/10 text-rose-600 dark:text-rose-455"
                      : "bg-slate-100 dark:bg-slate-800/80 text-slate-400 dark:text-slate-600"
                  }`}>
                    {step.status === "success" && "✓ Done"}
                    {step.status === "active" && "Active"}
                    {step.status === "failed" && "✖ Fail"}
                    {step.status === "pending" && "Wait"}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Content (List / Success Screen / Empty State) */}
      <div className="flex-grow md:overflow-y-visible overflow-y-auto min-h-0 pr-1 scrollbar-thin space-y-4">
        {isCheckoutSuccess ? (
          <div className="space-y-4">
            {/* Success Confirmation Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex flex-col items-center justify-center py-8 px-5 text-center border border-emerald-500/20 dark:border-emerald-900/30 bg-emerald-500/5 dark:bg-emerald-950/5 rounded-2xl shadow-xs space-y-4"
            >
              <div className="relative">
                <div className="absolute -inset-2 bg-emerald-500/20 rounded-full blur-md animate-pulse" />
                <div className="relative w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/25">
                  <Check className="w-6.5 h-6.5" strokeWidth={3} />
                </div>
              </div>

              <div>
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-white tracking-tight">
                  🎉 Order Confirmed
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed max-w-xs">
                  Your purchase has been verified and processed securely.
                </p>
              </div>

              <div className="w-full bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 rounded-xl p-3.5 text-xs space-y-2 text-left">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400 font-medium">Order ID:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-250">
                    SC-{Math.floor(100000 + Math.random() * 900000)}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400 font-medium">Estimated Delivery:</span>
                  <span className="font-bold text-indigo-650 dark:text-indigo-400">
                    3-5 Business Days
                  </span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400 font-medium">Security Validation:</span>
                  <span className="px-1.5 py-0.5 bg-emerald-500/15 border border-emerald-500/20 text-emerald-700 dark:text-emerald-450 text-[9px] font-black rounded uppercase tracking-wider">
                    VERIFIED
                  </span>
                </div>
              </div>

              <button
                onClick={onSyncCart}
                className="w-full py-2.5 px-4 bg-slate-900 dark:bg-slate-100 hover:bg-slate-850 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-extrabold text-xs rounded-xl transition-all duration-200 shadow-xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-slate-500/35"
              >
                Shop Again
              </button>
            </motion.div>

            {/* Read-Only Locked Cart items */}
            {items.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                  Items Purchased
                </h4>
                <div className="opacity-60 pointer-events-none transition-opacity duration-300">
                  <CartList
                    items={items}
                    onUpdateQuantity={onUpdateQuantity}
                    onRemove={onRemoveItem}
                    disabled={true}
                  />
                </div>
              </div>
            )}
          </div>
        ) : hasItems ? (
          <CartList
            items={items}
            onUpdateQuantity={onUpdateQuantity}
            onRemove={onRemoveItem}
            disabled={isCheckoutLoading}
          />
        ) : (
          <EmptyCart onContinueShopping={onSyncCart} disabled={isCheckoutLoading} />
        )}
      </div>

      {/* Coupon, Summary, and Checkout panel (Locked on success) */}
      {hasItems && !isCheckoutSuccess && (
        <div className="space-y-4 pt-3 border-t border-slate-200 dark:border-slate-800 shrink-0">
          <CouponSection
            coupon={coupon}
            onApplyCoupon={onApplyCoupon}
            disabled={isCheckoutLoading}
            subtotal={orderSummary.subtotal}
          />

          <OrderSummary data={orderSummary} />

          <button
            onClick={onCheckout}
            disabled={isCheckoutLoading}
            aria-label="Secure checkout transaction"
            className="w-full py-3 px-4 bg-gradient-to-tr from-indigo-600 via-indigo-650 to-violet-600 hover:from-indigo-500 hover:to-violet-550 disabled:from-slate-100 disabled:to-slate-100 dark:disabled:from-slate-900 dark:disabled:to-slate-900 text-white disabled:text-slate-400 dark:disabled:text-slate-650 font-bold text-xs rounded-xl shadow-md shadow-indigo-600/15 hover:shadow-indigo-500/25 active:translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 border border-indigo-500/10 cursor-pointer disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          >
            {isCheckoutLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Processing Transaction...</span>
              </>
            ) : (
              <span>🔒 Secure AI Checkout</span>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
