import { X } from "lucide-react";
import { CollectionList } from "./CollectionList";
import { useEffect } from "react";

const PopupProduct = ({ onClose, searchQuery }: any) => {
  useEffect(() => {
    // Disable body scroll
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      // Enable body scroll again
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="relative w-[95vw] max-w-5xl h-[85vh] bg-white rounded-2xl shadow-2xl flex flex-col my-6 border border-gray-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0 bg-gray-50/60">
        <div className="flex items-center gap-3">
          <h2 className="font-semibold text-lg text-gray-900">Search Results</h2>
          {searchQuery && (
            <span className="text-xs bg-indigo-50 text-indigo-700 font-medium px-2.5 py-1 rounded-full border border-indigo-100 max-w-[200px] sm:max-w-xs truncate">
              &ldquo;{searchQuery}&rdquo;
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-200/70 transition"
          aria-label="Close search"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Scrollable Products List */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 min-h-0">
        <CollectionList onClose={onClose} searchQuery={searchQuery} />
      </div>
    </div>
  );
};

export default PopupProduct;