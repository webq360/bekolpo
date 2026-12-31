"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PopupProduct from "./PopupProduct";
import CategoryDropdown from "./CategoryDropdown";

interface NavbarSearchProps {
  className?: string;
}

const placeholderPhrases = [
  "Search by products...",
  "Search by brands...",
  "Search by category...",
];

const NavbarSearch: React.FC<NavbarSearchProps> = ({ className = "" }) => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isFocused, setIsFocused] = useState<boolean>(false);

  // Typewriter animation state for search placeholder
  const [phraseIndex, setPhraseIndex] = useState<number>(0);
  const [charIndex, setCharIndex] = useState<number>(0);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Typewriter effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentPhrase = placeholderPhrases[phraseIndex];

    if (!isDeleting && charIndex < currentPhrase.length) {
      timer = setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, 70);
    } else if (!isDeleting && charIndex === currentPhrase.length) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
    } else if (isDeleting && charIndex > 0) {
      timer = setTimeout(() => {
        setCharIndex((prev) => prev - 1);
      }, 35);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % placeholderPhrases.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  const animatedPlaceholder = placeholderPhrases[phraseIndex].substring(0, charIndex);

  // Global shortcut (Ctrl+K / Cmd+K) and Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "Escape") {
        setSearchQuery("");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* Desktop & Tablet Compact Search Bar */}
      <div className="hidden md:flex items-center w-full">
        <form
          onSubmit={(e) => e.preventDefault()}
          className={`flex items-center relative w-full h-10 rounded-full transition-all duration-200 border ${
            isFocused
              ? "bg-white border-black/40 ring-2 ring-black/5 shadow-xs"
              : "bg-gray-100/90 hover:bg-gray-100 border-gray-200/90"
          }`}
        >
          {/* Integrated Category Icon */}
          <div className="pl-2 shrink-0 flex items-center">
            <CategoryDropdown />
          </div>

          {/* Subtle separator */}
          <div className="h-4.5 w-[1px] bg-gray-300/80 shrink-0 mx-1.5" />

          {/* Search Input Field */}
          <input
            ref={searchInputRef}
            type="text"
            placeholder={animatedPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="w-full bg-transparent pl-2 pr-2 text-xs lg:text-[13px] text-gray-800 placeholder-gray-400 outline-none"
          />

          {/* Right Action: Search Icon with Black Background */}
          <button
            type="submit"
            className="w-8 h-8 rounded-full bg-black text-white hover:bg-gray-800 flex items-center justify-center transition-all duration-200 shrink-0 mr-1 shadow-2xs hover:scale-105 active:scale-95 cursor-pointer"
            title="Search"
            aria-label="Search"
          >
            <Search className="h-4 w-4 text-white" />
          </button>
        </form>
      </div>

      {/* Full Catalog Search Modal (Opened when typing) */}
      {searchQuery.trim().length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-sm pt-14 sm:pt-20 px-3 sm:px-6 overflow-y-auto"
          onClick={() => setSearchQuery("")}
        >
          <PopupProduct
            onClose={() => setSearchQuery("")}
            searchQuery={searchQuery}
          />
        </div>
      )}
    </div>
  );
};

export default NavbarSearch;
