import { Product } from "@/types/product";
import axios from "axios";

const api = axios.create({
  baseURL: "https://fakestoreapi.com",
});


export const getProducts = async () => {
  const response = await api.get<Product[]>("/products");

  return response.data;
};

export const getProductById = async (
  id: string
): Promise<Product> => {
  const response = await api.get<Product>(
    `/products/${id}`
  );

  return response.data;
};