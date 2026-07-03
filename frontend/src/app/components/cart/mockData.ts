import { CartItem } from "./types";

/**
 * Predefined electronic mock items database.
 */
export const MOCK_PRODUCTS: Record<string, Omit<CartItem, "quantity">> = {
  mouse: {
    id: "prod_mouse",
    name: "Wireless Mouse",
    price: 25.0,
    maxStock: 10,
    description: "Ergonomic 2.4GHz wireless optical mouse with adjustable DPI.",
    imageUrl: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=80&h=80&fit=crop",
    stockStatus: "in-stock",
  },
  keyboard: {
    id: "prod_keyboard",
    name: "Mechanical Keyboard",
    price: 85.0,
    maxStock: 3,
    description: "Tactile blue switches with customizable RGB backlighting profiles.",
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=80&h=80&fit=crop",
    stockStatus: "low-stock",
  },
  monitor: {
    id: "prod_monitor",
    name: "Gaming Monitor",
    price: 299.99,
    maxStock: 8,
    description: "27-inch QHD IPS gaming display with 144Hz refresh rate.",
    imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=80&h=80&fit=crop",
    stockStatus: "in-stock",
  },
  cable: {
    id: "prod_cable",
    name: "USB-C Cable",
    price: 12.5,
    maxStock: 15,
    description: "3ft braided high-speed charging and sync cable.",
    imageUrl: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=80&h=80&fit=crop",
    stockStatus: "in-stock",
  },
  powerbank: {
    id: "prod_powerbank",
    name: "Power Bank",
    price: 45.0,
    maxStock: 2,
    description: "20,000mAh external battery pack with fast-charge dual output.",
    imageUrl: "https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?w=80&h=80&fit=crop",
    stockStatus: "low-stock",
  },
};

/**
 * Maps simulated user IDs to their initial mock carts.
 */
export const USER_CARTS_PRESETS: Record<string, CartItem[]> = {
  user123: [
    { ...MOCK_PRODUCTS.mouse, quantity: 1 } as CartItem,
    { ...MOCK_PRODUCTS.keyboard, quantity: 1 } as CartItem,
  ],
  user456: [
    { ...MOCK_PRODUCTS.monitor, quantity: 1 } as CartItem,
  ],
  shopper_john: [
    { ...MOCK_PRODUCTS.cable, quantity: 1 } as CartItem,
    { ...MOCK_PRODUCTS.powerbank, quantity: 1 } as CartItem,
  ],
};
