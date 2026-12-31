import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { LayoutGrid } from "lucide-react";
import { MegaMenuItems } from "@/data/megaMenuItems";
import Masonry from "react-masonry-css";
import CategoryMenuSection from "./CategoryMenuSection";

type Props = {
  items: MegaMenuItems;
  isLoading: any;
};

const breakpointColumnsObj = {
  default: 5,
  1024: 5,
  768: 1,
};

const CategoryList = ({ items, isLoading }: Props) => {
  return (
    <>
      {(Object.keys(items) as Array<keyof MegaMenuItems>).map((menu) => (
        <NavigationMenuItem key={menu}>
          <NavigationMenuTrigger className="bg-gray-100/90 hover:bg-gray-200/80 data-[state=open]:bg-indigo-50 data-[state=open]:text-indigo-600 rounded-full px-3.5 py-2 text-xs md:text-sm font-semibold flex items-center gap-2 text-gray-700 hover:text-black transition-all">
            <LayoutGrid className="w-4 h-4 text-indigo-600 shrink-0" />
            <span className="hidden sm:inline">{menu}</span>
          </NavigationMenuTrigger>
          <NavigationMenuContent className="p-6 shadow-xl border border-gray-100 bg-white w-screen absolute left-1/2 -translate-x-1/2 rounded-b-2xl">
            <div className="max-w-7xl mx-auto">
              <Masonry
                breakpointCols={breakpointColumnsObj}
                className={`flex gap-6`}
                columnClassName="space-y-4 w-auto"
              >
                {isLoading ? (
                  <span className="text-sm text-gray-500">Loading categories...</span>
                ) : (
                  items[menu]?.map((section, idx) => (
                    <CategoryMenuSection
                      key={`${section.title || "section"}-${idx}`}
                      title={section.title}
                      items={section.items}
                      link={section.link}
                    />
                  ))
                )}
              </Masonry>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      ))}
    </>
  );
};

export default CategoryList;
