"use client";

type Currency = {
  id: string;
  label: string;
  icon: string;
  border: string;
  bg: string;
  text: string;
  hoverBorder: string;
  hoverBg: string;
  hoverText: string;
};

interface QuoteTokensProps {
  selectedTokens: string[];
  onTokenToggle: (token: string) => void;
}

const currencies: Currency[] = [
  {
    id: "sol",
    label: "SOL",
    icon: "https://assets.coingecko.com/coins/images/4128/large/solana.png",
    border: "rgba(20, 241, 149, 0.65)",
    bg: "rgba(20, 241, 149, 0.05)",
    text: "rgba(20, 241, 149, 0.9)",
    hoverBorder: "#14F195BF",
    hoverBg: "#14F1951A",
    hoverText: "#14F195",
  },
  {
    id: "usdc",
    label: "USDC",
    icon: "/images/usd-coin-usdc-logo.svg",
    border: "rgba(59, 130, 246, 0.35)",
    bg: "rgba(59, 130, 246, 0.05)",
    text: "rgba(59, 130, 246, 0.9)",
    hoverBorder: "rgba(59, 130, 246, 0.45)",
    hoverBg: "rgba(59, 130, 246, 0.1)",
    hoverText: "rgba(59, 130, 246, 1)",
  },
  {
    id: "usd1",
    label: "USD1",
    icon: "/images/usd-coin-usdc-logo.svg",
    border: "rgba(168, 85, 247, 0.35)",
    bg: "rgba(168, 85, 247, 0.05)",
    text: "rgba(168, 85, 247, 0.9)",
    hoverBorder: "rgba(168, 85, 247, 0.45)",
    hoverBg: "rgba(168, 85, 247, 0.1)",
    hoverText: "rgba(168, 85, 247, 1)",
  },
];

export default function CurrencySelector({
  selectedTokens,
  onTokenToggle,
}: QuoteTokensProps) {
  return (
    <div className="grid grid-cols-3 gap-[12px]">
      {currencies.map((c) => {
        const isSelected = selectedTokens.includes(c.id);
        const borderColor = isSelected ? c.hoverBorder : c.border;
        const bgColor = isSelected ? c.hoverBg : c.bg;
        const textColor = isSelected ? c.hoverText : c.text;

        return (
          <div
            key={c.id}
            className="flex flex-row flex-1 gap-[4px] justify-start items-center"
          >
            <button
              type="button"
              onClick={() => onTokenToggle(c.id)}
              className="group flex flex-row gap-[4px] justify-start items-center flex-shrink-0"
            >
              <div
                className="
                  flex flex-row items-center gap-[2px]
                  h-[24px] pl-[4px] pr-[7px]
                  rounded-full border-[1px]
                  cursor-pointer font-medium
                  transition-colors duration-125 ease-in-out
                "
                style={{
                  borderColor: borderColor,
                  backgroundColor: bgColor,
                  color: textColor,
                }}
                onMouseEnter={(e) => {
                  Object.assign(e.currentTarget.style, {
                    borderColor: c.hoverBorder,
                    backgroundColor: c.hoverBg,
                    color: c.hoverText,
                  });
                }}
                onMouseLeave={(e) => {
                  Object.assign(e.currentTarget.style, {
                    borderColor: borderColor,
                    backgroundColor: bgColor,
                    color: textColor,
                  });
                }}
              >
                <img
                  src={c.icon}
                  alt={c.label}
                  width={16}
                  height={16}
                  className="w-[16px] h-[16px]"
                />
                <span className="text-[13px] tracking-[-0.02em]">
                  {c.label}
                </span>
              </div>
            </button>
          </div>
        );
      })}
    </div>
  );
}
