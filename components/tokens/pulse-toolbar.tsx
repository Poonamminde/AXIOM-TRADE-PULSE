"use client";

import Image from "next/image";
import {
  HelpCircle,
  ListChecks,
  ChevronDown,
  BookmarkX,
  Keyboard,
  Volume2,
  Crosshair,
  Settings,
  Wallet,
  Zap,
} from "lucide-react";

export default function PulseToolbar() {
  return (
    <div className="flex-none flex w-full h-[32px] items-center justify-center">
      {/* Left */}
      <div className="flex-1 flex items-center gap-3">
        <span className="text-textPrimary text-[20px] font-medium">Pulse</span>

        {/* Chain switch */}
        <div className="flex items-center gap-1">
          <button
            className="w-8 h-8 rounded-full bg-primaryStroke/60 scale-110 flex items-center justify-center"
            aria-label="Switch to Solana"
          >
            <Image src="https://assets.coingecko.com/coins/images/4128/large/solana.png" alt="SOL" width={20} height={20} />
          </button>

          <button
            className="w-8 h-8 rounded-full hover:bg-primaryStroke/30 opacity-60 hover:opacity-100 flex items-center justify-center"
            aria-label="Switch to BNB"
          >
            <Image
              src="/images/bnb-fill.svg"
              alt="BNB"
              width={20}
              height={20}
              className="grayscale-[0.3]"
            />
          </button>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {/* Help */}
        <button className="w-6 h-6 flex items-center justify-center">
          <HelpCircle size={16} className="w-5 h-5 text-gray-500 hover:text-gray-500/80 transition" />
        </button>

        {/* Display dropdown */}
        <button className="h-8 px-3 gap-2 flex items-center rounded-full bg-[#22242D] hover:bg-[#22242D]/80 transition-colors">
          <ListChecks size={16} className="w-4 h-4 text-textPrimary" />
          <span className="text-sm font-bold text-textPrimary">Display</span>
          <ChevronDown size={16} className="w-4 h-4 text-textPrimary" />
        </button>

        {/* Icons */}
        <IconButton>
          <BookmarkX size={16} />
        </IconButton>

        <IconButton>
          <Keyboard size={16} />
        </IconButton>

        <IconButton>
          <Volume2 size={16} />
        </IconButton>

        {/* Crosshair + settings */}
        <button className="group w-8 h-8 rounded-full bg-background hover:bg-primaryStroke/60 relative">
          <Crosshair size={16} className="w-4 h-4 text-textSecondary group-hover:text-textPrimary mx-auto mt-[6px]" />
          <Settings size={16} className="w-3 h-3 text-textSecondary group-hover:text-textPrimary absolute bottom-0 right-0" />
        </button>

        {/* Wallet */}
        <button
          className="h-8 px-3 gap-2 border border-border rounded-full
                     flex items-center hover:bg-primaryStroke/35 transition"
        >
          <Wallet size={16} className="w-4 h-4 text-textSecondary group-hover:text-textPrimary" />
          <span className="text-sm text-textSecondary font-medium">1</span>
          <Image src="https://assets.coingecko.com/coins/images/4128/large/solana.png" alt="SOL" width={16} height={16} />
          <span className="text-sm font-medium text-textPrimary">0</span>
          <ChevronDown size={16} className="w-4 h-4 text-textSecondary group-hover:text-textPrimary" />
        </button>

        {/* Amount input (tablet only) */}
        <div className="hidden sm:block lg:hidden">
          <div
            className="border border-border h-8 min-w-[216px]
                       px-3 gap-2 rounded-full flex items-center
                       hover:bg-primaryStroke/35 transition"
          >
            <Zap className="w-4 h-4 text-textTertiary" />
            <input
              className="flex-1 bg-transparent outline-none text-sm text-textPrimary placeholder:text-textTertiary"
              placeholder="0.0"
              value="0"
              readOnly
            />
            <Image src="https://assets.coingecko.com/coins/images/4128/large/solana.png" alt="SOL" width={16} height={16} />

          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- helpers ---------------- */

function IconButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="group w-8 h-8 rounded-full bg-background hover:bg-primaryStroke/60 flex items-center justify-center transition">
      <div className="w-4 h-4 text-textSecondary group-hover:text-textPrimary">
        {children}
      </div>
    </button>
  );
}

function Preset({ label, active }: { label: string; active?: boolean }) {
  return (
    <button
      className={`w-6 h-6 rounded flex items-center justify-center text-xs font-medium
        ${
          active
            ? "text-primaryBlue hover:text-primaryBlueHover hover:bg-primaryBlueHover/10"
            : "text-textSecondary hover:bg-primaryStroke/60"
        } transition`}
    >
      {label}
    </button>
  );
}
