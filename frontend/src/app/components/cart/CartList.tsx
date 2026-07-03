"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CartItem } from "./types";
import CartItemCard from "./CartItemCard";

interface CartListProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  disabled?: boolean;
}

/**
 * Renders a list of CartItemCard components with smooth exit and layout shifts.
 *
 * @param props - CartListProps containing list items and action handlers.
 */
export default function CartList({
  items,
  onUpdateQuantity,
  onRemove,
  disabled = false,
}: CartListProps) {
  return (
    <div className="space-y-3">
      <AnimatePresence initial={false}>
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <CartItemCard
              item={item}
              onUpdateQuantity={onUpdateQuantity}
              onRemove={onRemove}
              disabled={disabled}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
