"use client";

import { useEffect, useState } from "react";

export interface CategoryItem {
  _id: string;
  name: string;
  slug?: string;
  isSubCategory?: boolean;
  parentCategory?: any;
  status?: string;
}

// Fallback categories if database or API is unreachable
const fallbackCategories: CategoryItem[] = [
  { _id: "1", name: "Clothing & Fashion" },
  { _id: "2", name: "Electronics & Gadgets" },
  { _id: "3", name: "Footwear & Shoes" },
  { _id: "4", name: "Health & Beauty" },
  { _id: "5", name: "Home & Kitchen" },
  { _id: "6", name: "Groceries & Food" },
  { _id: "7", name: "Watches & Accessories" },
];

export function useMainCategories() {
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const baseApi =
          process.env.NEXT_PUBLIC_BASE_API || "http://localhost:5000/api/v1";
        const res = await fetch(`${baseApi}/category`);

        if (res.ok) {
          const json = await res.json();
          const data: CategoryItem[] = json?.data || [];

          // Filter only active MAIN categories (excluding sub-categories)
          let main = data.filter(
            (c) =>
              (c.status === "active" || !c.status) &&
              !c.isSubCategory &&
              !c.parentCategory
          );

          // Fallback if flags are not populated
          if (main.length === 0) {
            main = data.filter(
              (c) => (c.status === "active" || !c.status) && !c.parentCategory
            );
          }

          if (main.length === 0 && data.length > 0) {
            main = data.filter((c) => c.status === "active" || !c.status);
          }

          setCategories(main.length > 0 ? main : fallbackCategories);
        } else {
          setCategories(fallbackCategories);
        }
      } catch (err) {
        console.error("Failed to load categories:", err);
        setCategories(fallbackCategories);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, isLoading };
}
