import { Product } from "@/types/product";

export const products: Product[] = [
    {
      id: 1,
      title: "iPhone 15",
      price: 999,
      image: "https://picsum.photos/300/300?1",
      category: "Phones",
      description: "Latest Apple smartphone",
      rating: 4.8,
    },
    {
      id: 2,
      title: "Samsung S24",
      price: 899,
      image: "https://picsum.photos/300/300?2",
      category: "Phones",
      description: "Flagship Android phone",
      rating: 4.7,
    },
    {
      id: 3,
      title: "MacBook Pro",
      price: 1999,
      image: "https://picsum.photos/300/300?3",
      category: "Laptops",
      description: "Powerful laptop for developers",
      rating: 4.9,
    },
  ];