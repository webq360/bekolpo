"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CategoryDropdown from "./CategoryDropdown";
import PopupProduct from "./PopupProduct";

const placeholderPhrases = [
  "Search by products...",
  "Search by brands...",
  "Search by category...",
];

const MobileSearch: React.FC = () => {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFullModal, setShowFullModal] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Typewriter animation state for search placeholder
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentPhrase = placeholderPhrases[phraseIndex];

    if (!isDeleting && charIndex < currentPhrase.length) {
      timer = setTimeout(() => setCharIndex((prev) => prev + 1), 70);
    } else if (!isDeleting && charIndex === currentPhrase.length) {
      timer = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && charIndex > 0) {
      timer = setTimeout(() => setCharIndex((prev) => prev - 1), 35);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % placeholderPhrases.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  const animatedPlaceholder = placeholderPhrases[phraseIndex].substring(0, charIndex);

  const handleToggle = () => {
    const next = !mobileSearchOpen;
    setMobileSearchOpen(next);
    if (next) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  };

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      setShowFullModal(true);
      setMobileSearchOpen(false);
    }
  };

  return (
    <div className="relative md:hidden flex items-center">
      {/* Mobile Search Icon Button */}
      <button
        type="button"
        onClick={handleToggle}
        className={`h-9 w-9 rounded-full flex items-center justify-center transition-all ${
          mobileSearchOpen
            ? "bg-black text-white shadow-xs"
            : "text-gray-700 hover:text-black hover:bg-gray-100"
        }`}
        aria-label="Search"
      >
        {mobileSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
      </button>

      {/* Floating Mobile Search Overlay */}
      <AnimatePresence>
        {mobileSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-x-3 top-[72px] sm:top-[80px] bg-white p-2.5 rounded-2xl shadow-2xl border border-gray-200 z-50"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center h-10 w-full rounded-xl bg-gray-100/90 border border-gray-200 px-2 gap-1.5"
            >
              <div className="shrink-0 flex items-center">
                <CategoryDropdown />
              </div>
              <div className="h-4 w-[1px] bg-gray-300 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder={animatedPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent px-1.5 text-xs sm:text-sm text-gray-800 placeholder-gray-400 outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="p-1 rounded-full text-gray-400 hover:text-gray-600 transition"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="submit"
                className="w-7 h-7 rounded-full bg-black text-white hover:bg-gray-800 flex items-center justify-center shrink-0 transition"
              >
                <Search className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Catalog Search Modal */}
      {showFullModal && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-sm pt-14 px-3 overflow-y-auto"
          onClick={() => setShowFullModal(false)}
        >
          <PopupProduct
            onClose={() => setShowFullModal(false)}
            searchQuery={searchQuery}
          />
        </div>
      )}
    </div>
  );
};

export default MobileSearch;
