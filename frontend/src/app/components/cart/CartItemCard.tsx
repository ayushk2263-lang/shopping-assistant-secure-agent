"use client";

import Image from "next/image";
import { Plus, Minus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CartItem } from "./types";
import { formatPrice } from "./useCart";

interface CartItemCardProps {
  item: CartItem;
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  disabled?: boolean;
}

/**
 * Renders a single shopping cart item with stock badges, quantity bounds checks, and animations.
 *
 * @param props - CartItemCardProps object containing item details and action handlers.
 */
export default function CartItemCard({
  item,
  onUpdateQuantity,
  onRemove,
  disabled = false,
}: CartItemCardProps) {
  const isMin = item.quantity <= 1;
  const isMax = item.quantity >= item.maxStock;

  return (
    <div className="group relative flex gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800/85 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:border-indigo-500/20 dark:hover:border-indigo-400/25 transition-all duration-300">
      {/* Product Image Thumbnail */}
      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-950 shrink-0 border border-slate-100 dark:border-slate-800/60">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          sizes="80px"
          priority
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Details Info */}
      <div className="flex-grow flex flex-col justify-between min-w-0">
        <div>
          <div className="flex justify-between items-start gap-2">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate tracking-tight">
              {item.name}
            </h4>
            <button
              onClick={() => onRemove(item.id)}
              disabled={disabled}
              aria-label={`Remove ${item.name} from cart`}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-455 dark:hover:bg-rose-950/20 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-550/20 disabled:opacity-30 disabled:pointer-events-none"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5 leading-normal">
            {item.description}
          </p>
        </div>

        {/* Quantity selectors, Price, Stock Badge & Subtotal */}
        <div className="flex items-center justify-between mt-2 flex-wrap gap-2">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs font-black text-indigo-600 dark:text-indigo-400 font-mono">
                {formatPrice(item.price)}
              </span>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono">
                Sub: <span className="font-bold text-slate-650 dark:text-slate-350">{formatPrice(item.price * item.quantity)}</span>
              </span>
            </div>
            {/* Stock status badge */}
            <span
              className={`text-[8px] font-black px-1.5 py-0.5 rounded-md w-fit border uppercase tracking-wider ${
                item.stockStatus === "in-stock"
                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400"
                  : item.stockStatus === "low-stock"
                  ? "bg-amber-500/10 border-amber-500/25 text-amber-700 dark:text-amber-400"
                  : "bg-rose-500/10 border-rose-500/20 text-rose-700 dark:text-rose-455"
              }`}
            >
              {item.stockStatus === "in-stock"
                ? "In Stock"
                : item.stockStatus === "low-stock"
                ? `Only ${item.maxStock} left`
                : "Out of Stock"}
            </span>
          </div>

          {/* Quantity Controls buttons */}
          <div className="flex items-center gap-0.5 bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 rounded-xl p-1 shrink-0 shadow-inner">
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              disabled={isMin || disabled}
              aria-label={`Decrease quantity of ${item.name}`}
              className="p-1 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              <Minus className="w-3 h-3" />
            </button>

            {/* Micro-animation on count update */}
            <div className="w-7 text-center text-xs font-bold text-slate-800 dark:text-slate-250 font-mono overflow-hidden relative h-4 select-none">
              <AnimatePresence mode="wait">
                <motion.span
                  key={item.quantity}
                  initial={{ y: 6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -6, opacity: 0 }}
                  transition={{ duration: 0.12 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  {item.quantity}
                </motion.span>
              </AnimatePresence>
            </div>

            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              disabled={isMax || disabled}
              aria-label={`Increase quantity of ${item.name}`}
              className="p-1 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
