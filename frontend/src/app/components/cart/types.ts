/**
 * Represents stock availability status.
 */
export type StockStatus = "in-stock" | "low-stock" | "out-of-stock";

/**
 * Interface representing a single item in the shopping cart.
 */
export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  maxStock: number;
  description: string;
  imageUrl: string;
  stockStatus: StockStatus;
}

/**
 * Interface representing the current state of a coupon application.
 */
export interface CouponState {
  status: "ready" | "applying" | "applied" | "invalid" | "expired";
  discountPercent: number;
  message?: string;
}

/**
 * Interface representing calculated order financial details.
 */
export interface OrderSummaryData {
  subtotal: number;
  tax: number;
  shipping: number;
  discountAmount: number;
  finalTotal: number;
}

/**
 * Interface representing the overall cart state.
 */
export interface CartState {
  items: CartItem[];
  coupon: CouponState;
  processed: boolean;
}
