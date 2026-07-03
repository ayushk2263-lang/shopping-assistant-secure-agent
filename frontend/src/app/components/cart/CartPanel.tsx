"use client";

import { Loader2, Check } from "lucide-react";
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
}

/**
 * CartPanel aggregates all sub-cart components (AI status card, products, coupon section, billing summary, checkout button).
 *
 * @param props - CartPanelProps containing cart items, summary data, loading states, and callback handlers.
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
}: CartPanelProps) {
  const hasItems = items.length > 0;

  return (
    <div className="flex flex-col gap-4 h-full min-h-0">
      {/* AI Awareness Card */}
      <div className="border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 rounded-2xl p-4 backdrop-blur-md shadow-sm transition-colors duration-200 shrink-0">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-white">
              AI Shopping Assistant
            </h4>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
              Model: Gemini Flash
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Live
          </span>
        </div>
      </div>

      {/* Cart Content (List or Empty State) */}
      <div className="flex-grow overflow-y-auto min-h-0 pr-1 scrollbar-thin">
        {hasItems ? (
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

      {/* Coupon, Summary, and Checkout panel */}
      {hasItems && (
        <div className="space-y-4 pt-3 border-t border-slate-200 dark:border-slate-800 shrink-0">
          <CouponSection
            coupon={coupon}
            onApplyCoupon={onApplyCoupon}
            disabled={isCheckoutLoading}
          />

          <OrderSummary data={orderSummary} />

          <button
            onClick={onCheckout}
            disabled={isCheckoutLoading || isCheckoutSuccess}
            aria-label="Secure checkout transaction"
            className="w-full py-3 px-4 bg-gradient-to-tr from-indigo-600 via-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:from-slate-100 disabled:to-slate-100 dark:disabled:from-slate-900 dark:disabled:to-slate-900 text-white disabled:text-slate-400 dark:disabled:text-slate-650 font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/15 hover:shadow-indigo-500/25 active:translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 border border-indigo-500/20"
          >
            {isCheckoutLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Processing Transaction...</span>
              </>
            ) : isCheckoutSuccess ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Order Placed Successfully ✓</span>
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
