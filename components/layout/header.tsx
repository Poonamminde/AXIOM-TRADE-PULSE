"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Star,
  Bell,
  Wallet,
  ChevronDown,
  LineChart,
  Settings,
  Search,
} from "lucide-react";
import NavigationCarousel from "./navigation-carousel";

export default function Header() {
  return (
    <div>
      <header className="flex h-[52px] sm:h-[64px] w-full items-center justify-between border-b border-[#22242d] px-4 lg:px-6">
        {/* LEFT: LOGO */}
        <Link href="/?chain=sol" className="flex items-center gap-2 shrink-0">
          <Image
            src="/images/axiom-svg.svg"
            alt="Logo"
            width={36}
            height={36}
            priority
          />
          <span className="hidden 2xl:block text-lg font-bold text-textPrimary">
            Axiom
          </span>
        </Link>

        {/* CENTER: NAVIGATION */}
        <NavigationCarousel />


        {/* RIGHT: ACTIONS */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {/* SEARCH */}
          <button className="hidden sm:flex h-8 items-center gap-2 rounded-full border border-primaryStroke px-3 text-textTertiary hover:bg-primaryStroke/40">
            <Search className="w-4 h-4 text-textPrimary" />
            <span className="hidden 2xl:block text-xs">
              Search by token or CA…
            </span>
          </button>

          <div className="relative flex">
            <div data-state="closed" className="w-full">
              <button
                type="button"
                className="hover:brightness-125 border-[2px] flex flex-shrink-0 flex-row h-[32px] pl-[8px] pr-[6px] gap-[6px] justify-center items-center rounded-full transition-all duration-150 ease-in-out active:scale-[0.96]"
                style={{ borderColor: "rgba(20, 241, 149, 0.1)" }}
              >
                <Image
                  src="https://assets.coingecko.com/coins/images/4128/large/solana.png"
                  alt="Solana"
                  width={16}
                  height={16}
                  priority
                />

                <span className="text-[14px] text-textPrimary font-medium">
                  SOL
                </span>

              </button>
            </div>
          </div>

          {/* DEPOSIT */}
          <button className="hidden sm:flex bg-[#526FFF] h-[32px] px-[12px] flex-row justify-start items-center rounded-full hover:bg-primaryBlueHover">
            <span className="text-nowrap text-background text-[14px] font-bold">
              Deposit
            </span>
          </button>

          {/* ICON BUTTONS */}
          <div className="relative w-8 h-8 rounded-full overflow-hidden bg-[#22242D] hover:bg-[#22242D]/80 flex items-center justify-center">
            <IconButton>
              <Star className="w-4 h-4" />
            </IconButton>
          </div>

          <div className="relative w-8 h-8 rounded-full overflow-hidden bg-[#22242D] hover:bg-[#22242D]/80 flex items-center justify-center">
            <IconButton>
              <Bell className="w-4 h-4" />
            </IconButton>
          </div>



          <div className="relative flex">
            <button className="min-w-max bg-[#22242D] flex h-8 px-3 gap-2 items-center rounded-full hover:bg-[#22242D]/80 transition-colors">
              {/* Wallet icon */}
              <Wallet className="w-4 h-4 text-textPrimary" />

              {/* SOL balance */}
              <div className="hidden xl:flex items-center gap-1 whitespace-nowrap">
                <Image
                  src="https://assets.coingecko.com/coins/images/4128/large/solana.png"
                  alt="SOL"
                  width={16}
                  height={16}
                />
                <span className="text-sm font-semibold text-textPrimary">0</span>
              </div>

              {/* Divider */}
              <div className="hidden xl:block w-px h-4 bg-secondaryStroke" />

              {/* USDC balance */}
              <div className="hidden xl:flex items-center gap-1 whitespace-nowrap">
                <Image
                  src="/images/usd-coin-usdc-logo.svg"
                  alt="USDC"
                  width={16}
                  height={16}
                />
                <span className="text-sm font-semibold text-textPrimary">0</span>
              </div>

              {/* Dropdown arrow */}
              <ChevronDown className="w-4 h-4 text-textPrimary" />
            </button>
          </div>

          <div className="relative w-8 h-8 rounded-full overflow-hidden bg-primaryStroke">
            <Image src="/images/avatar.svg" alt="User" fill draggable={false} priority className="w-4 h-4 object-cover transition-all duration-150 brightness-100 hover:brightness-110" />
          </div>

          {/* USER AVATAR */}
          <button className="relative w-8 h-8 rounded-full overflow-hidden bg-[#22242D] hover:bg-[#22242D]/80 flex items-center justify-center">
            <Image src="/images/user-setting-svgrepo-com.svg" alt="User" width={20} height={20} className="object-contain" />
            <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-primaryGreen border border-background" />
          </button>

        </div>
      </header>
      <div className="hidden sm:block border-b border-[#22242d]">
        <div
          className="grayscale-[30%] hover:grayscale-0 transition-[filter]
                   relative flex flex-row w-full h-[28px]
                   gap-[8px] pb-[1px]
                   overflow-hidden px-6  sm:border-primaryStroke/50"
        >
          {/* Settings */}
          <div className="flex h-full items-center z-20 gap-[8px]">
            <button
              type="button"
              className="min-w-[24px] min-h-[24px]
                       flex items-center justify-center
                       text-gray-500 hover:text-gray-400
                       transition-colors duration-125 ease-in-out
                       border-r-1 pr-4 border-[#22242d]"
            >
              <Settings className="w-[14px] h-[14px]" />
            </button>
          </div>

          {/* Divider */}
          <div className="flex h-full items-center z-20 gap-[8px]">
            <div className="w-[1px] h-[16px] bg-primaryStroke" />
          </div>

          {/* Star + Chart */}
          <div className="flex h-full items-center z-20 gap-[8px]">
            <button
              type="button"
              className="min-w-[24px] min-h-[24px]
                       flex items-center justify-center
                       text-textSecondary
                       hover:bg-primaryStroke/60
                       transition-colors duration-125 ease-in-out
                       rounded-[4px]"
            >
              <Star className="w-[14px] h-[14px]" />
            </button>

            <button
              type="button"
              className="min-w-[24px] min-h-[24px]
                       flex items-center justify-center
                       text-gray-500 hover:text-gray-400
                       transition-colors duration-125 ease-in-out
                       rounded-[4px]"
            >
              <LineChart className="w-[14px] h-[14px]" />
            </button>
          </div>

          {/* Divider */}
          <div className="flex h-full items-center z-20 gap-[8px]">
            <div className="w-[1px] h-[16px] bg-primaryStroke" />
          </div>

          {/* Scroll / ticker area */}
          <div className="flex items-center flex-1 overflow-hidden min-w-0 show-bins-container duration-150 ease-in-out">
            <div
              className="h-full flex flex-row gap-[1px] pt-[1px]
                       items-center overflow-x-auto
                       ticker-scroll-container
                       [&::-webkit-scrollbar]:hidden
                       [-ms-overflow-style:none]
                       [scrollbar-width:none]
                       animate-ticker min-w-0"
            >
              <div className="w-0 h-full relative flex" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- NAVIGATION CAROUSEL ---------------- */


/* ---------------- ICON BUTTON ---------------- */

function IconButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="h-8 w-8 flex items-center justify-center rounded-full bg-primaryStroke hover:bg-secondaryStroke transition-colors">
      {children}
    </button>
  );
}
