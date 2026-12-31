"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { LayoutGrid, ChevronRight, ChevronDown } from "lucide-react";
import { useGetAllCategoryQuery } from "@/redux/featured/category/categoryApi";

interface TreeNode {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  children: TreeNode[];
}

const CategoryDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeParentId, setActiveParentId] = useState<string | null>(null);
  const [activeLevel2Id, setActiveLevel2Id] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { data: allCategories, isLoading } = useGetAllCategoryQuery();

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 200);
  };

  // Close dropdown on outside click or Escape key, and cleanup timeout
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  // Helper to extract string ID from ObjectId or populated object
  const getId = (val: any): string | null => {
    if (!val) return null;
    if (typeof val === "string") return val;
    if (typeof val === "object" && val._id) return val._id.toString();
    return null;
  };

  // Build the 3-level hierarchy dynamically from API data
  // Level 1: Parent Category
  // Level 2: Category (assigned under Parent Category)
  // Level 3: Sub Category (assigned under Level 2 Category)
  const categoryTree: TreeNode[] = useMemo(() => {
    if (!allCategories || !Array.isArray(allCategories) || allCategories.length === 0) {
      return [];
    }

    // 1. Identify Level 1 (Parent Categories: no parentCategory & not marked isSubCategory)
    const level1Raw = allCategories.filter((cat: any) => {
      const parentId = getId(cat.parentCategory);
      return !parentId && cat.isSubCategory !== true;
    });

    const rootCategories =
      level1Raw.length > 0
        ? level1Raw
        : allCategories.filter((cat: any) => !getId(cat.parentCategory));

    // 2. Build 3-level tree
    return rootCategories.map((parent: any): TreeNode => {
      const pId = parent._id.toString();
      const parentSubIds = (parent.subCategories || [])
        .map((s: any) => getId(s))
        .filter(Boolean);

      // Level 2: categories where parentCategory === parent._id OR included in parent's subCategories
      const level2Items = allCategories.filter((c: any) => {
        const cId = c._id.toString();
        if (cId === pId) return false;
        const parentId = getId(c.parentCategory);
        return parentId === pId || parentSubIds.includes(cId);
      });

      const level2Nodes: TreeNode[] = level2Items.map((l2: any): TreeNode => {
        const l2Id = l2._id.toString();
        const l2SubIds = (l2.subCategories || [])
          .map((s: any) => getId(s))
          .filter(Boolean);

        // Level 3: categories where parentCategory === l2._id OR included in l2's subCategories
        const level3Items = allCategories.filter((c: any) => {
          const cId = c._id.toString();
          if (cId === l2Id || cId === pId) return false;
          const parentId = getId(c.parentCategory);
          return parentId === l2Id || l2SubIds.includes(cId);
        });

        const level3Nodes: TreeNode[] = level3Items.map((l3: any): TreeNode => ({
          _id: l3._id.toString(),
          name: l3.name,
          slug: l3.slug || l3.name.toLowerCase().replace(/\s+/g, "-"),
          image: l3.image,
          children: [],
        }));

        return {
          _id: l2._id.toString(),
          name: l2.name,
          slug: l2.slug || l2.name.toLowerCase().replace(/\s+/g, "-"),
          image: l2.image,
          children: level3Nodes,
        };
      });

      return {
        _id: parent._id.toString(),
        name: parent.name,
        slug: parent.slug || parent.name.toLowerCase().replace(/\s+/g, "-"),
        image: parent.image,
        children: level2Nodes,
      };
    });
  }, [allCategories]);

  // Set default active parent when opening
  useEffect(() => {
    if (isOpen && categoryTree.length > 0 && !activeParentId) {
      setActiveParentId(categoryTree[0]._id);
      setActiveLevel2Id(null);
    }
  }, [isOpen, categoryTree, activeParentId]);

  const activeParent =
    categoryTree.find((p) => p._id === activeParentId) || categoryTree[0];
  const level2Categories = activeParent?.children || [];

  const activeLevel2 =
    level2Categories.find((c) => c._id === activeLevel2Id) || null;
  const level3Categories = activeLevel2?.children || [];

  return (
    <div
      className="relative"
      ref={dropdownRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Category Trigger Button (Icon Only - No Background) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        onMouseEnter={handleMouseEnter}
        className="flex items-center justify-center p-1.5 text-pink-600 hover:text-pink-700 transition-colors duration-200 select-none bg-transparent outline-none focus:outline-none cursor-pointer"
        aria-expanded={isOpen}
        aria-label="Categories"
        title="Categories"
      >
        <LayoutGrid
          className={`w-5 h-5 transition-all duration-200 ${
            isOpen ? "text-pink-700 scale-105" : "text-pink-600 hover:text-pink-700"
          }`}
        />
      </button>

      {/* Cascading 3-Level Menu Flyout (Parent Category -> Category -> Sub Category) */}
      {isOpen && (
        <div
          className="absolute left-0 top-full pt-2 z-50"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex flex-row bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in-98 duration-150">
          {/* Level 1: Parent Categories */}
          <div className="w-56 sm:w-64 max-h-[520px] overflow-y-auto divide-y divide-gray-100/80 border-r border-gray-100 scrollbar-thin">
            {isLoading ? (
              <div className="p-4 space-y-2">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="h-8 bg-gray-100 rounded-lg animate-pulse"
                  />
                ))}
              </div>
            ) : categoryTree.length === 0 ? (
              <div className="p-4 text-xs text-gray-500 text-center">
                No categories found.
              </div>
            ) : (
              categoryTree.map((parent) => {
                const isActive = activeParent?._id === parent._id;
                const hasChildren = parent.children.length > 0;

                return (
                  <div
                    key={parent._id}
                    onMouseEnter={() => {
                      setActiveParentId(parent._id);
                      setActiveLevel2Id(null);
                    }}
                    className={`group flex items-center justify-between px-4 py-2.5 text-[13px] cursor-pointer transition-colors duration-150 ${
                      isActive
                        ? "text-pink-600 bg-pink-50/50 font-semibold"
                        : "text-gray-700 hover:text-pink-600 hover:bg-gray-50/80"
                    }`}
                  >
                    <Link
                      href={`/category/${parent.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="flex-1 truncate pr-2"
                    >
                      {parent.name}
                    </Link>
                    {hasChildren && (
                      <ChevronRight
                        className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                          isActive
                            ? "text-pink-600"
                            : "text-gray-400 group-hover:text-pink-600"
                        }`}
                      />
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Level 2: Category (Opens only if Parent Category has children assigned) */}
          {level2Categories.length > 0 && (
            <div className="w-56 sm:w-64 max-h-[520px] overflow-y-auto divide-y divide-gray-100/80 border-r border-gray-100 bg-gray-50/30 scrollbar-thin animate-in fade-in duration-100">
              {level2Categories.map((l2) => {
                const isL2Active = activeLevel2?._id === l2._id;
                const hasLevel3 = l2.children.length > 0;

                return (
                  <div
                    key={l2._id}
                    onMouseEnter={() => setActiveLevel2Id(l2._id)}
                    className={`group flex items-center justify-between px-4 py-2.5 text-[13px] cursor-pointer transition-colors duration-150 ${
                      isL2Active
                        ? "text-pink-600 bg-pink-50/60 font-semibold"
                        : "text-gray-700 hover:text-pink-600 hover:bg-gray-100/60"
                    }`}
                  >
                    <Link
                      href={`/category/${l2.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="flex-1 truncate pr-2"
                    >
                      {l2.name}
                    </Link>
                    {hasLevel3 && (
                      <ChevronRight
                        className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                          isL2Active
                            ? "text-pink-600"
                            : "text-gray-400 group-hover:text-pink-600"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Level 3: Sub Category (Opens only if Level 2 Category has children assigned) */}
          {activeLevel2 && level3Categories.length > 0 && (
            <div className="w-56 sm:w-64 max-h-[520px] overflow-y-auto divide-y divide-gray-100/80 bg-white p-2 scrollbar-thin animate-in fade-in duration-100">
              <div className="px-3 py-1.5 text-xs font-bold text-pink-600 uppercase tracking-wider border-b border-gray-100 mb-1">
                {activeLevel2.name}
              </div>
              {level3Categories.map((l3) => (
                <Link
                  key={l3._id}
                  href={`/category/${l3.slug}`}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-[13px] text-gray-700 hover:text-pink-600 hover:bg-pink-50/50 rounded-lg transition-colors truncate"
                >
                  {l3.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    )}
    </div>
  );
};

export default CategoryDropdown;
