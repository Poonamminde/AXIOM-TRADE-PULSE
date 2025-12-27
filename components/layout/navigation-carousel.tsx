import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";


export default function NavigationCarousel() {
  const navRef = useRef<HTMLElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const navigationItems = [
    "Discover",
    "Pulse",
    "Trackers",
    "Perpetuals",
    "Yield",
    "Vision",
    "Portfolio",
    "Rewards",
  ];

  const checkScrollButtons = () => {
    if (navRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = navRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    checkScrollButtons();
    const nav = navRef.current;
    if (nav) {
      nav.addEventListener("scroll", checkScrollButtons);
      // Check on resize
      window.addEventListener("resize", checkScrollButtons);
      return () => {
        nav.removeEventListener("scroll", checkScrollButtons);
        window.removeEventListener("resize", checkScrollButtons);
      };
    }
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (navRef.current) {
      const scrollAmount = 200; // Adjust scroll amount as needed
      const newScrollLeft =
        navRef.current.scrollLeft +
        (direction === "left" ? -scrollAmount : scrollAmount);
      navRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="hidden sm:flex flex-1 relative items-center mr-8 overflow-hidden px-2 min-w-0">
      {showLeftArrow && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 z-10 h-10 w-8 flex items-center justify-center rounded-full bg-transparent transition-all duration-125 ease-in-out"
          aria-label="Scroll left"
        >
          <ChevronLeft strokeWidth={4} className="w-4 h-4 text-textPrimary" />
        </button>
      )}
      <nav
        ref={navRef}
        className="flex flex-1 overflow-x-auto gap-1 px-4 truncate hide-scrollbar"
        style={{
          scrollbarWidth: 'none', /* Firefox */
          msOverflowStyle: 'none', /* IE and Edge */
        }}
      >
        {navigationItems.map((item) => (
          <Link
            key={item}
            href={`/${item.toLowerCase()}?chain=sol`}
            className="h-8 px-3 flex items-center rounded-sm text-sm font-medium text-textPrimary hover:bg-[#526FFF]/20 hover:text-[#526FFF] transition-colors whitespace-nowrap"
          >
            {item}
          </Link>
        ))}
      </nav>
      {showRightArrow && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 z-10 h-10 w-8 flex items-center justify-center rounded-full bg-transparent transition-all duration-125 ease-in-out"
          aria-label="Scroll right"
        >
          <ChevronRight strokeWidth={4} className="w-4 h-4 text-textPrimary" />
        </button>
      )}
    </div>
  );
}