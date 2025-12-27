"use client";

import Image from "next/image";

type Protocal = {
  name: string;
  color: string;
  compact?: boolean;
};

interface ProtocalGridProps {
  selectedProtocols: string[];
  onProtocolToggle: (protocol: string) => void;
  onSelectAll: () => void;
  onUnselectAll: () => void;
}


const protocols: Protocal[] = [
  { name: "Pump", color: "#53d38e" },
  { name: "Mayhem", color: "#ff6b6b"},
  { name: "Bonk", color: "#ffa500"},
  { name: "Bags", color: "#9b59b6"},
  { name: "Moonshot", color: "#4ecdc4"},
  { name: "Heaven", color: "#87ceeb"},
  { name: "Daos.fun", color: "#f39c12"},
  { name: "Candle", color: "#e74c3c"},
  { name: "Sugar", color: "#f1c40f"},
  { name: "Believe", color: "#3498db"},
  { name: "Jupiter Studio", color: "#1abc9c"},
  { name: "Moonit", color: "#3498db"},
  { name: "Boop", color: "#e91e63"},
  { name: "LaunchLab", color: "#673ab7"},
  { name: "Dynamic BC", color: "#00bcd4"},
];

export default function ProtocalGrid({
  selectedProtocols,
  onProtocolToggle,
  onSelectAll,
  onUnselectAll,
}: ProtocalGridProps) {

  const allProtocolNames = protocols.map((p) => p.name);
  
  const allSelected = allProtocolNames.length > 0 && 
    allProtocolNames.every((name) => selectedProtocols.includes(name));
  
  const someSelected = selectedProtocols.length > 0;

  return (
    <>
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs text-textSecondary">Protocols</span>
        <div className="flex gap-2">
          {allSelected ? (
            <button
              onClick={onUnselectAll}
              className="text-xs font-medium px-2 py-1 rounded-full bg-secondaryStroke/40 hover:bg-secondaryStroke/70"
            >
              Unselect All
            </button>
          ) : (
            <button
              onClick={onSelectAll}
              className="text-xs font-medium px-2 py-1 rounded-full bg-secondaryStroke/40 hover:bg-secondaryStroke/70"
            >
              Select All
            </button>
          )}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-[12px]">
        {protocols.map((protocol) => {
          const isSelected = selectedProtocols.includes(protocol.name);
          const color = protocol.color;
          const borderColor = isSelected
            ? color
            : `${color}59`; // 35% opacity in hex
          const bgColor = isSelected
            ? `${color}1A` // 10% opacity when selected
            : `${color}0D`; // 5% opacity in hex
          const hoverBorderColor = `${color}73`; // 45% opacity in hex
          const hoverBgColor = `${color}1A`; // 10% opacity in hex
          const textColor = isSelected ? color : `${color}E6`; // 90% opacity in hex
          const hoverTextColor = color; // 100% opacity

          return (
            <button
              key={protocol.name}
              type="button"
              onClick={() => onProtocolToggle(protocol.name)}
              className={`group flex justify-start items-center ${
                selectedProtocols.includes(protocol.name) ? "grayscale-[0.35] opacity-[0.65]" : ""
              }`}
            >
              <div
                className="relative flex h-[24px] items-center gap-[3px] px-4 rounded-full cursor-pointer transition-all duration-125 ease-in-out"
                style={{
                  border: `1px solid ${borderColor}`,
                  backgroundColor: bgColor,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = hoverBorderColor;
                  e.currentTarget.style.backgroundColor = hoverBgColor;
                  const span = e.currentTarget.querySelector("span");
                  if (span) span.style.color = hoverTextColor;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = borderColor;
                  e.currentTarget.style.backgroundColor = bgColor;
                  const span = e.currentTarget.querySelector("span");
                  if (span) span.style.color = textColor;
                }}
              >
                <span
                  className="z-30 text-[13px] font-medium text-nowrap transition-colors duration-125"
                  style={{ color: textColor }}
                >
                  {protocol.name}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
}
