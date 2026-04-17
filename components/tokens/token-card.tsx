"use client";

import Image from "next/image";
import { memo, useMemo, useState, useRef, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { cn, formatLargeNumber } from "@/lib/utils";
import type { Token } from "@/types/token";
import {
  PenLine,
  Globe,
  Search,
  Camera,
  Copy,
  TrendingUp,
  CalendarDays,
  Crosshair,
  Ghost,
  Users,
  Trophy,
  UserCheck,
  User,
  Briefcase,
  Pill,
  Zap,
} from "lucide-react";
import Tooltip from "@/components/ui/tooltip";


interface TokenCardProps {
  token: Token;
  onClick?: () => void;
}

export const TokenCard = memo(function TokenCard({
  token,
  onClick,
}: TokenCardProps) {
  const daysSince = useMemo(() => {
    if (token.category === "new-pairs" && token.launchDate) {
      const days = Math.floor(
        (Date.now() - new Date(token.launchDate).getTime()) / (1000 * 60 * 60 * 24)
      );
      if (days >= 30) {
        const months = Math.floor(days / 30);
        return `${months}mo`;
      }
      return `${days}d`;
    }
    if (token.category === "migrated" && token.migrationDate) {
      const days = Math.floor(
        (Date.now() - new Date(token.migrationDate).getTime()) / (1000 * 60 * 60 * 24)
      );
      if (days >= 30) {
        const months = Math.floor(days / 30);
        return `${months}mo`;
      }
      return `${days}d`;
    }
    return null;
  }, [token.category, token.launchDate, token.migrationDate]);

  const twitter = token.socialMediaLinks?.twitter || (token as any).twitter;
  const website = token.socialMediaLinks?.website || (token as any).website;
  const explorer = (token as any).explorer;

  return (
    <div className="hover:bg-[#22242d80]">
      <div
        className={cn(
          "group relative w-full overflow-hidden",
          "bg-backgroundSecondary border-b border-[#22242d]",
          "hover:bg-backgroundecondary/80 transition-all duration-300 p-1"
        )}
      >

        <div className="absolute right-1 top-1 bottom-1 w-[116px] box-border z-10 flex flex-col justify-between gap-[4px] text-right bg-[#526fff06] text-xs
        hover:bg-[#526fff12] hover:shadow-[0_0_40px_16px_rgba(255,255,255,0.15)] rounded-sm py-2">
          <div>
            <Stat label="MC" value={`$${formatLargeNumber(token.marketCap)}`} color="text-[#2A87B5]" />
            <Stat label="V" value={`$${formatLargeNumber(token.volume24h)}`} color="text-white" />
          </div>
          <div className="p-1 flex flex-row-reverse text-xs text-[#526FFF] font-medium">
            <div className="flex gap-1">
              <Zap size={16} />
              0 SOL
            </div>
          </div>
        </div>

        <div className="flex gap-[12px]">
          <div className="flex flex-col gap-1 shrink-0">
            <ImagePopover imageUrl={token.logoUrl || "/placeholder.png"} alt={token.symbol}>
              <div className="p-[2px] border-[1px] border-yellow-500 rounded-sm">
                <div className="relative w-[74px] h-[74px] shrink-0 bg-[#B2EDC7] p-1 border border-yellow-200">
                  <Image
                    src={token.logoUrl || "/placeholder.png"}
                    alt={token.symbol}
                    fill
                    className="rounded-[4px] object-cover"
                  />
                </div>

                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity pointer-events-none">
                  <Camera size={24} className="text-white" />
                </div>
              </div>
            </ImagePopover>
            <div className="flex items-center gap-1 max-w-[74px]">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigator.clipboard.writeText(token.address);
                }}
                className="flex items-center gap-1 text-[10px] text-textTertiary hover:text-textSecondary truncate"
                title={token.address}
              >
                <span className="truncate text-xs text-gray-500">
                  {token.address.slice(0, 6)}...{token.address.slice(-4)}
                </span>
              </button>
            </div>
          </div>

          <div className="flex flex-col flex-1 min-w-0 gap-[6px]">
            <div className="flex items-center gap-[6px] min-w-0">
              <span className="truncate text-[16px] font-medium text-textPrimary">
                {token.symbol}
              </span>

              <button
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-[4px]
                text-textTertiary hover:text-primaryBlueHover truncate"
              >
                <span className="truncate max-w-[68px] text-sm text-gray-500">{token.name}</span>
                <Copy size={14} className="text-gray-500" />
              </button>
            </div>

            <div className="flex gap-[8px]">
              <IconLink href='#' className="text-blue-400 hover:text-blue-300">
                <User size={12} />
              </IconLink>
              <IconLink href='#' className="hover:text-blue-400">
                <Briefcase size={12} />
              </IconLink>
              <IconLink href='#' className="hover:text-blue-400">
                <Pill size={12} />
              </IconLink>
              <IconLink href={twitter} className="hover:text-blue-400">
                <PenLine size={12} />
              </IconLink>

              <IconLink
                href={website}
                className="hover:text-blue-400"
              >
                <Globe size={12} className="hover:text-blue-300" />
              </IconLink>

              <IconLink
                href={explorer}
                className="text-textSecondary hover:text-primaryBlueHover"
              >
                <Search size={12} />
              </IconLink>
            </div>
            <div className="flex items-center gap-[4px]">
              {token.proTraders !== undefined && (
                <Tooltip text="Pro Traders">
                  <div className="flex items-center gap-1">
                    <Trophy size={16} className="text-gray-500" />
                    <span className="text-xs">{formatLargeNumber(token.proTraders)}</span>
                  </div>
                </Tooltip>
              )}
              {token.holders !== undefined && (
                <Tooltip text="Holders">
                  <div className="flex items-center gap-1">
                    <Users size={16} className="text-gray-500" />
                    <span className="text-xs">{formatLargeNumber(token.holders)}</span>
                  </div>
                </Tooltip>
              )}
              {token.transactions !== undefined && (
                <Tooltip text="Transactions">
                  <div className="flex items-center gap-1">
                    <Crosshair size={16} className="text-gray-500" />
                    <span className="text-xs">{formatLargeNumber(token.transactions)}</span>
                  </div>
                </Tooltip>
              )}
              {token.snipersHolding !== undefined && (
                <Tooltip text="Snipers Holding">
                  <div className="flex items-center gap-1">
                    <Ghost size={16} className="text-gray-500" />
                    <span className="text-xs">{formatLargeNumber(token.snipersHolding)}</span>
                  </div>
                </Tooltip>
              )}
              {token.kols !== undefined && (
                <Tooltip text="KOLs">
                  <div className="flex items-center gap-1">
                    <UserCheck size={16} className="text-gray-500" />
                    <span className="text-xs">{formatLargeNumber(token.kols)}</span>
                  </div>
                </Tooltip>
              )}
            </div>
          </div>
        </div>

        {/* BADGES - Bottom Line */}
        <div className="flex flex-wrap gap-[4px] py-[6px]">
          {(() => {
            let badgeIndex = 0;
            return (
              <>
                <Badge
                  icon={TrendingUp}
                  value={`${token.priceChange24h >= 0 ? '+' : ''}${token.priceChange24h.toFixed(1)}%`}
                  label="24h Price Change"
                  index={badgeIndex++}
                />
                {daysSince && (
                  <Badge
                    icon={CalendarDays}
                    value={`DS ${daysSince}`}
                    label={token.category === "new-pairs" ? "Days Since Launch" : "Days Since Migration"}
                    index={badgeIndex++}
                  />
                )}
                {token.holders !== undefined && (
                  <Badge
                    icon={Crosshair}
                    value={formatLargeNumber(token.holders)}
                    label="Holders"
                    index={badgeIndex++}
                  />
                )}
                {token.snipersHolding !== undefined && token.holders && (
                  <Badge
                    icon={Ghost}
                    value={`${((token.snipersHolding / token.holders) * 100).toFixed(1)}%`}
                    label="Snipers Holding"
                    index={badgeIndex++}
                  />
                )}
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );
});

function ImagePopover({
  imageUrl,
  alt,
  children
}: {
  imageUrl: string;
  alt: string;
  children: React.ReactNode;
}) {
  const [show, setShow] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!show || !triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();
    const scrollY = window.scrollY;
    const scrollX = window.scrollX;

    setCoords({
      top: rect.bottom + scrollY + 8,
      left: rect.left + scrollX,
    });
  }, [show]);

  return (
    <>
      <div
        ref={triggerRef}
        className="relative inline-block"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>

      {show &&
        createPortal(
          <div
            className="fixed z-[9999]"
            style={{
              top: coords.top,
              left: coords.left,
            }}
            onMouseEnter={() => setShow(true)}
            onMouseLeave={() => setShow(false)}
          >
            <div className="p-2 bg-backgroundTertiary border border-[#22242d] rounded-[4px] shadow-lg pointer-events-auto max-h-[300px] overflow-y-auto">
              <div className="relative w-[200px] h-[200px] bg-[#B2EDC7] rounded-md">
                <Image
                  src={imageUrl}
                  alt={alt}
                  fill
                  className="rounded-[4px] object-cover"
                />
              </div>
              <div className="text-sm font-medium text-gray-500 py-2">Similar Tokens</div>
              <div className="flex align-center justify-between p-2 border border-[#22242d] rounded-md gap-2 text-xs mb-2">
                <div className="relative w-[30px] h-[30px] bg-[#B2EDC7] rounded-md">
                  <Image
                    src={imageUrl}
                    alt={alt}
                    fill
                    className="rounded-[4px] object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div>vwance <span className="text-green-500">1d</span></div>
                  <div className="flex justify-between text-gray-500">
                    <div>TX: 2h</div>
                    <div>3.84K</div>
                  </div>
                </div>
              </div>
              <div className="flex align-center justify-between p-2 border border-[#22242d] rounded-md gap-2 text-xs mb-2">
                <div className="relative w-[30px] h-[30px] bg-[#B2EDC7] rounded-md">
                  <Image
                    src={imageUrl}
                    alt={alt}
                    fill
                    className="rounded-[4px] object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div>vwance yellow <span className="text-green-500">1d</span></div>
                  <div className="flex justify-between text-gray-500">
                    <div>TX: 9h</div>
                    <div>20.84K</div>
                  </div>
                </div>
              </div>
            </div>

          </div>,
          document.body
        )}
    </>
  );
}


function Stat({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color?: string;
}) {
  const fullLabel = label === "MC" ? "Market Cap" : label === "V" ? "Volume 24h" : label;

  return (
    <div className="flex gap-[4px] justify-end items-end">
      <span className="text-gray-500 text-[12px]">{label}</span>
      <Tooltip text={fullLabel}>
        <span className={cn("text-sm font-medium cursor-help", color)}>
          {value}
        </span>
      </Tooltip>
    </div>
  );
}

function Badge({
  icon: Icon,
  value,
  label,
  index = 0,
}: {
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  value: string;
  label?: string;
  index?: number;
}) {
  const isBlue = index % 2 === 0;
  const textColor = isBlue ? "text-blue-500" : "text-green-500";

  const badgeContent = (
    <div className={cn(
      "flex items-center gap-[4px] h-[24px] px-[6px] rounded-full border border-[#22242d] bg-gray-900",
      textColor,
    )}>
      {Icon && (
        <Icon size={14} className={textColor} />
      )}
      <span
        className={cn(
          "text-[12px] font-medium",
          textColor
        )}
      >
        {value}
      </span>
    </div>
  );

  if (label) {
    return (
      <Tooltip text={label}>
        <div className="cursor-help">
          {badgeContent}
        </div>
      </Tooltip>
    );
  }

  return badgeContent;
}

interface IconLinkProps {
  href?: string;
  children: React.ReactNode;
  className?: string;
}

function IconLink({ href, children, className }: IconLinkProps) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

