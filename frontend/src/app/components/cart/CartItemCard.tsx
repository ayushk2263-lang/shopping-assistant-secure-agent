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
    <div className="flex gap-4 p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-all duration-200 ease-in-out hover:border-slate-350 dark:hover:border-slate-700">
      {/* Product Image Thumbnail */}
      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950 shrink-0 border border-slate-100 dark:border-slate-900">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          sizes="80px"
          priority
          className="object-cover"
        />
      </div>

      {/* Product Details info */}
      <div className="flex-grow flex flex-col justify-between min-w-0">
        <div>
          <div className="flex justify-between items-start gap-2">
            <h4 className="text-sm font-bold text-slate-800 dark:text-white truncate">
              {item.name}
            </h4>
            <button
              onClick={() => onRemove(item.id)}
              disabled={disabled}
              aria-label={`Remove ${item.name} from cart`}
              className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Quantity selectors & Price & Stock Badge */}
        <div className="flex items-center justify-between mt-2.5">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400 font-mono">
              {formatPrice(item.price)}
            </span>
            {/* Stock status badge */}
            <span
              className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md w-fit border ${
                item.stockStatus === "in-stock"
                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400"
                  : item.stockStatus === "low-stock"
                  ? "bg-amber-500/10 border-amber-500/20 text-amber-700 dark:text-amber-400"
                  : "bg-rose-500/10 border-rose-500/20 text-rose-700 dark:text-rose-400"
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
          <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl p-1 shrink-0">
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              disabled={isMin || disabled}
              aria-label={`Decrease quantity of ${item.name}`}
              className="p-1 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors duration-150"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>

            {/* Micro-animation on count update */}
            <div className="w-7 text-center text-xs font-bold text-slate-800 dark:text-white font-mono overflow-hidden relative h-4">
              <AnimatePresence mode="wait">
                <motion.span
                  key={item.quantity}
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.15 }}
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
              className="p-1 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors duration-150"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
