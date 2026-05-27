import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  MOCK_ANNOUNCEMENTS,
  MOCK_ORDERS,
  MOCK_PRODUCTS,
  MOCK_PROMOTIONS,
  MOCK_REVIEWS,
  MOCK_TRANSACTIONS,
  type Announcement,
  type Order,
  type OrderStatus,
  type Product,
  type Promotion,
  type Review,
  type Transaction,
} from "@/constants/mockData";

interface AppDataContextType {
  orders: Order[];
  products: Product[];
  transactions: Transaction[];
  announcements: Announcement[];
  reviews: Review[];
  promotions: Promotion[];
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  toggleProductStock: (productId: string) => void;
  updateProduct: (productId: string, updates: Partial<Product>) => void;
  addProduct: (product: Omit<Product, "id" | "sold">) => void;
  addReview: (reviewId: string, reply: string) => void;
}

const AppDataContext = createContext<AppDataContextType>({
  orders: [],
  products: [],
  transactions: [],
  announcements: [],
  reviews: [],
  promotions: [],
  updateOrderStatus: () => {},
  toggleProductStock: () => {},
  updateProduct: () => {},
  addProduct: () => {},
  addReview: () => {},
});

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [transactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [announcements] = useState<Announcement[]>(MOCK_ANNOUNCEMENTS);
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [promotions] = useState<Promotion[]>(MOCK_PROMOTIONS);

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  }, []);

  const toggleProductStock = useCallback((productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, inStock: !p.inStock } : p))
    );
  }, []);

  const updateProduct = useCallback((productId: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...updates } : p))
    );
  }, []);

  const addProduct = useCallback((product: Omit<Product, "id" | "sold">) => {
    const newProduct: Product = {
      ...product,
      id: "p" + Date.now().toString(),
      sold: 0,
    };
    setProducts((prev) => [newProduct, ...prev]);
  }, []);

  const addReview = useCallback((reviewId: string, reply: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, sellerReply: reply } : r))
    );
  }, []);

  return (
    <AppDataContext.Provider
      value={{
        orders,
        products,
        transactions,
        announcements,
        reviews,
        promotions,
        updateOrderStatus,
        toggleProductStock,
        updateProduct,
        addProduct,
        addReview,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export const useAppData = () => useContext(AppDataContext);
