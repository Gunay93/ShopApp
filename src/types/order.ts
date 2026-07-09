import { Product } from "@/types/product";

export type OrderItem = Product & {
  qty: number;
};
export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";
  
export type Order = {
  id: string;
  items: OrderItem[];
  total: number;
  createdAt: number;
  status: OrderStatus;
};