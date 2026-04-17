"use client";

import { useState, useRef, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { Fuel, HardDrive, TrendingUp, Ban } from "lucide-react";

interface PresetTooltipProps {
  children: React.ReactNode;
}

const presetData = [
  { icon: <TrendingUp size={12} className="text-gray-500" />, value: "20%" },
  { icon: <Fuel size={12} className="text-yellow-500" />, value: "0.001" },
  { icon: <HardDrive size={12} className="text-gray-500" />, value: "0.1" },
  { icon: <Ban size={12} className="text-gray-500" />, value: "0.1" },
];

export function PresetTooltip({ children }: PresetTooltipProps) {
  const [show, setShow] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!show || !triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();
    const scrollY = window.scrollY;
    const scrollX = window.scrollX;

    setCoords({
      top: rect.bottom + scrollY + 4,
      left: rect.left + rect.width / 2 + scrollX,
    });
  }, [show]);

  return (
    <>
      <div
        ref={triggerRef}
        className="relative inline-block"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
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
              transform: "translateX(-50%)",
            }}
            onMouseEnter={() => setShow(true)}
            onMouseLeave={() => setShow(false)}
          >
            <div className="bg-backgroundTertiary border border-[#22242d] rounded-[4px] shadow-lg p-1 pointer-events-auto">
              <div className="flex flex-col gap-1">
                {presetData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="flex-shrink-0">{item.icon}</div>
                    <span className={`text-xs font-medium ${index === 1 ? "text-yellow-500" : "text-gray-400"}`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

