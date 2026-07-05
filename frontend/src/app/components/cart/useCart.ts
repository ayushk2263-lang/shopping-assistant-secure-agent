"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { CouponState, OrderSummaryData, CartState, CartItem } from "./types";
import { USER_CARTS_PRESETS, MOCK_PRODUCTS } from "./mockData";

/**
 * Centered price formatter following Intl.NumberFormat API.
 */
export const formatPrice = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

const LOCAL_STORAGE_KEY = "secure_cart_state";

/**
 * Custom hook managing cart state, quantities, and localStorage persistence.
 * Dispatches async events back to parent components when connected to the backend.
 *
 * @param userId - The ID of the currently logged-in user.
 * @param onApplyCouponRequest - Callback invoked to delegate coupon validation.
 * @param onCheckoutRequest - Callback invoked to delegate checkout transactions.
 */
export function useCart(
  userId: string,
  isBackendOnline: boolean,
  onApplyCouponRequest?: (code: string) => void,
  onCheckoutRequest?: (cartId: string) => void
) {
  const [cartState, setCartState] = useState<CartState>({
    items: [],
    coupon: { status: "ready", discountPercent: 0 },
    processed: false,
  });
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);
  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false);

  // Load from localStorage or User Preset on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as CartState;
        // Verify user matching, otherwise load preset
        const userHasItems = parsed.items.every(
          (item) => USER_CARTS_PRESETS[userId]?.some((p) => p.id === item.id) || parsed.items.length === 0
        );
        if (userHasItems) {
          setCartState(parsed);
          setIsCheckoutSuccess(parsed.processed);
          return;
        }
      }
    } catch (e) {
      console.error("Failed to load cart from localStorage", e);
    }
    // Load Preset
    const initialItems = USER_CARTS_PRESETS[userId] || [];
    const newState: CartState = {
      items: initialItems,
      coupon: { status: "ready", discountPercent: 0 },
      processed: false,
    };
    setCartState(newState);
    setIsCheckoutSuccess(false);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newState));
  }, [userId]);

  // Save to localStorage when state changes
  const saveState = (state: CartState) => {
    setCartState(state);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  };

  /**
   * Resets or aligns local cart state to selected user preset.
   */
  const syncCart = useCallback((targetUserId: string) => {
    const items = USER_CARTS_PRESETS[targetUserId] || [];
    const newState: CartState = {
      items,
      coupon: { status: "ready", discountPercent: 0 },
      processed: false,
    };
    setIsCheckoutSuccess(false);
    setIsCheckoutLoading(false);
    saveState(newState);
  }, []);

  /**
   * Updates item quantity within bounds (1 to maxStock).
   */
  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    setCartState((prev) => {
      const items = prev.items.map((item) => {
        if (item.id === itemId) {
          const qty = Math.max(1, Math.min(quantity, item.maxStock));
          return { ...item, quantity: qty };
        }
        return item;
      });
      const newState = { ...prev, items };
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newState));
      } catch (e) {
        console.error(e);
      }
      return newState;
    });
  }, []);

  /**
   * Removes item from cart.
   */
  const removeItem = useCallback((itemId: string) => {
    setCartState((prev) => {
      const items = prev.items.filter((item) => item.id !== itemId);
      const newState = { ...prev, items };
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newState));
      } catch (e) {
        console.error(e);
      }
      return newState;
    });
  }, []);

  /**
   * Directly updates coupon state from a backend response.
   */
  const applyCouponDirectly = useCallback((
    code: string,
    discountPercent: number,
    status: CouponState["status"],
    message: string
  ) => {
    setCartState((prev) => {
      const newState = {
        ...prev,
        coupon: {
          status,
          discountPercent,
          message: message || `${code} applied!`,
        },
      };
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newState));
      } catch (e) {
        console.error(e);
      }
      return newState;
    });
  }, []);

  /**
   * Directly finalizes checkout based on a backend tool call result.
   */
  const checkoutDirectly = useCallback((success: boolean) => {
    setIsCheckoutLoading(false);
    if (success) {
      setIsCheckoutSuccess(true);
      setCartState((prev) => {
        const newState = { ...prev, processed: true };
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newState));
        } catch (e) {
          console.error(e);
        }
        return newState;
      });
    }
  }, []);

  /**
   * Directly updates the cart items and processed state from a backend response.
   */
  const updateCartDirectly = useCallback((
    items: { name: string; price?: number; unit_price?: number; quantity?: number }[],
    processed: boolean
  ) => {
    setCartState((prev) => {
      const mappedItems = items.map((backItem) => {
        const key = Object.keys(MOCK_PRODUCTS).find(
          (k) => MOCK_PRODUCTS[k].name.toLowerCase() === backItem.name.toLowerCase()
        );
        const presetProduct = key ? MOCK_PRODUCTS[key] : null;

        return {
          id: presetProduct?.id || `prod_${backItem.name.replace(/\s+/g, "_").toLowerCase()}`,
          name: backItem.name,
          price: backItem.price || backItem.unit_price || 0,
          quantity: backItem.quantity || 1,
          maxStock: presetProduct?.maxStock || 10,
          description: presetProduct?.description || "",
          imageUrl: presetProduct?.imageUrl || "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=80&h=80&fit=crop",
          stockStatus: presetProduct?.stockStatus || "in-stock",
        } as CartItem;
      });

      const newState = {
        ...prev,
        items: mappedItems,
        processed,
      };
      setIsCheckoutSuccess(processed);
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newState));
      } catch (e) {
        console.error(e);
      }
      return newState;
    });
  }, []);

  /**
   * Trigger coupon validation request.
   */
  const applyCoupon = useCallback(async (code: string) => {
    setCartState((prev) => ({
      ...prev,
      coupon: { status: "applying", discountPercent: 0, message: "Validating..." },
    }));

    if (isBackendOnline && onApplyCouponRequest) {
      onApplyCouponRequest(code);
    } else {
      // Mock fallback if offline or no callback registered
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const normalized = code.trim().toUpperCase();
      if (normalized === "WELCOME50") {
        applyCouponDirectly(code, 50, "applied", "WELCOME50 coupon applied! You saved 50%.");
      } else if (normalized === "SUMMER20") {
        applyCouponDirectly(code, 20, "applied", "SUMMER20 coupon applied! You saved 20%.");
      } else {
        applyCouponDirectly(code, 0, "invalid", "Invalid coupon code.");
      }
    }
  }, [isBackendOnline, onApplyCouponRequest, applyCouponDirectly]);

  /**
   * Trigger secure checkout request.
   */
  const checkout = useCallback(async () => {
    setIsCheckoutLoading(true);
    setIsCheckoutSuccess(false);

    if (isBackendOnline && onCheckoutRequest) {
      const cartId = userId === "user123" ? "cart_123" : userId === "user456" ? "cart_455" : "cart_789";
      const actualCartId = userId === "user456" ? "cart_456" : cartId;
      onCheckoutRequest(actualCartId);
    } else {
      // Mock fallback if offline or no callback registered
      await new Promise((resolve) => setTimeout(resolve, 1500));
      checkoutDirectly(true);
    }
  }, [userId, isBackendOnline, onCheckoutRequest, checkoutDirectly]);

  // Memoized expensive totals to optimize performance
  const orderSummary = useMemo<OrderSummaryData>(() => {
    const subtotal = cartState.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const tax = Math.round(subtotal * 0.08 * 100) / 100;
    const shipping = subtotal > 50 || cartState.items.length === 0 ? 0 : 9.99;
    const discountAmount = Math.round(subtotal * (cartState.coupon.discountPercent / 100) * 100) / 100;
    const finalTotal = Math.max(0, subtotal + tax + shipping - discountAmount);

    return {
      subtotal,
      tax,
      shipping,
      discountAmount,
      finalTotal,
    };
  }, [cartState.items, cartState.coupon.discountPercent]);

  return {
    cartItems: cartState.items,
    coupon: cartState.coupon,
    processed: cartState.processed,
    orderSummary,
    isCheckoutLoading,
    isCheckoutSuccess,
    updateQuantity,
    removeItem,
    applyCoupon,
    checkout,
    syncCart,
    applyCouponDirectly,
    checkoutDirectly,
    updateCartDirectly,
    setIsCheckoutLoading,
  };
}
