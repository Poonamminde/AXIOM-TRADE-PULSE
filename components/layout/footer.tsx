"use client";

import Image from "next/image";
import Link from "next/link";
import { 
    Settings, 
    Wallet, 
    ChevronDown, 
    Twitter, 
    Compass, 
    Activity, 
    BarChart3,
    Layout,
    Bell,
    Palette,
    FileText
} from "lucide-react";

export default function Footer() {
    return (
        <div className="hidden sm:block w-full px-4 border-t-1 border-border">
            <div className=" w-full h-[36px] min-h-[36px] ">
                <div className="relative flex w-full h-full">
                    <div className="flex overflow-x-auto overflow-y-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] flex-row justify-between w-full h-full gap-[16px] items-center min-w-0">
                        <div className="flex flex-row flex-shrink-0 h-[24px] px-[8px] gap-[8px] justify-start items-center">
                            <button className="text-[#526FFF] bg-[#526FFF33] px-[8px] flex flex-row h-[24px] gap-[4px] justify-start items-center rounded-[4px] hover:bg-primaryBlue/25 transition-colors duration-[150ms] ease-in-out cursor-pointer">
                                <Settings size={16} className="text-sm" />
                                <span className="text-[12px] font-semibold">PRESET 1</span>
                            </button>
                            
                            <div className="relative flex">
                                <div data-state="closed" className="w-full">
                                    <button className="group/wallets border border-primaryStroke flex flex-row h-[24px] pl-[8px] pr-[5px] gap-[6px] justify-start items-center rounded-full hover:bg-primaryStroke/60 transition-colors duration-[125ms] ease-in-out cursor-pointer">
                                        <div className="flex flex-row gap-[4px] justify-start items-center">
                                            <Wallet size={16} className="text-textTertiary group-hover/wallets:text-textSecondary transition-colors duration-[125ms] ease-in-out" />
                                            <span className="text-xs group-hover/wallets:text-textSecondary font-medium text-textSecondary transition-colors duration-[125ms] ease-in-out">1</span>
                                        </div>
                                        <div className="flex flex-row gap-[4px] justify-start items-center">
                                            <Image 
                                                alt="SOL" 
                                                loading="lazy" 
                                                width="14" 
                                                height="14" 
                                                decoding="async" 
                                                src="https://assets.coingecko.com/coins/images/4128/large/solana.png" 
                                                style={{ color: "transparent" }}
                                            />
                                            <span className="text-[12px] font-medium text-textSecondary">0</span>
                                        </div>
                                        <ChevronDown size={16} className="text-[14px] text-textSecondary group-hover:text-textPrimary transition-colors duration-150 ease-in-out cursor-pointer" />
                                    </button>
                                </div>
                            </div>
                        </div>
                        
                        <div className="w-[1px] h-[20px] bg-primaryStroke flex-shrink-0"></div>
                        
                        <div className="flex flex-row gap-[8px] justify-start items-center">
                            <button className="-mr-[4px] min-w-[24px] min-h-[24px] flex items-center justify-center text-textTertiary hover:text-textSecondary hover:bg-primaryStroke/40 transition-colors duration-125 ease-in-out rounded-[4px]">
                                <Settings size={16} className="text-[14px]" />
                            </button>
                            
                            <button className="group relative flex flex-row gap-[4px] h-[24px] px-[4px] justify-start items-center rounded-[4px] cursor-pointer hover:border-transparent border-[1px] border-transparent hover:bg-primaryStroke/60">
                                <div className="border-[1px] border-solid border-background absolute top-[-1px] right-[-3px] w-[7px] h-[7px] bg-decrease rounded-full"></div>
                                <Wallet size={16} className="text-sm text-textTertiary hover:text-textSecondary transition-colors group-hover:text-textSecondary" />
                                <span className="text-textSecondary text-[12px] leading-[16px] font-medium text-nowrap">Wallet</span>
                            </button>
                            
                            <button className="group relative flex flex-row gap-[4px] h-[24px] px-[4px] justify-start items-center rounded-[4px] cursor-pointer hover:border-transparent border-[1px] border-transparent hover:bg-primaryStroke/60">
                                <div className="border-[1px] border-solid border-background absolute top-[-1px] right-[-3px] w-[7px] h-[7px] bg-decrease rounded-full"></div>
                                <Twitter size={16} className="text-sm text-textTertiary hover:text-textSecondary transition-colors group-hover:text-textSecondary" />
                                <span className="text-textSecondary text-[12px] leading-[16px] font-medium text-nowrap">Twitter</span>
                            </button>
                            
                            <button className="group relative flex flex-row gap-[4px] h-[24px] px-[4px] justify-start items-center rounded-[4px] cursor-pointer hover:border-transparent border-[1px] border-transparent hover:bg-primaryStroke/60">
                                <div className="border-[1px] border-solid border-background absolute top-[-1px] right-[-3px] w-[7px] h-[7px] bg-decrease rounded-full"></div>
                                <Compass size={16} className="text-sm text-textTertiary hover:text-textSecondary transition-colors group-hover:text-textSecondary" />
                                <span className="text-textSecondary text-[12px] leading-[16px] font-medium text-nowrap">Discover</span>
                            </button>
                            
                            <button className="group relative flex flex-row gap-[4px] h-[24px] px-[4px] justify-start items-center rounded-[4px] cursor-pointer hover:border-transparent border-[1px] border-transparent hover:bg-primaryStroke/60">
                                <div className="border-[1px] border-solid border-background absolute top-[-1px] right-[-3px] w-[7px] h-[7px] bg-decrease rounded-full"></div>
                                <Activity size={16} className="text-sm text-textTertiary hover:text-textSecondary transition-colors group-hover:text-textSecondary" />
                                <span className="text-textSecondary text-[12px] leading-[16px] font-medium text-nowrap">Pulse</span>
                            </button>
                            
                            <button className="group relative flex flex-row gap-[4px] h-[24px] px-[4px] justify-start items-center rounded-[4px] cursor-pointer hover:border-transparent border-[1px] border-transparent hover:bg-primaryStroke/60">
                                <BarChart3 size={16} className="text-sm text-textTertiary hover:text-textSecondary transition-colors group-hover:text-textSecondary" />
                                <span className="text-textSecondary text-[12px] leading-[16px] font-medium text-nowrap">PnL</span>
                            </button>
                        </div>
                        
                        <div className="hidden lg:flex w-[1px] h-[20px] bg-primaryStroke flex-shrink-0"></div>
                        
                        <div className="hidden lg:flex flex-row gap-[16px] justify-start items-center">
                            <div className="hidden 2xl:flex">
                                <button className="text-[#F7931A] flex flex-row flex-shrink-0 h-[24px] px-[0px] gap-[4px] justify-start items-center hover:brightness-110 transition-all duration-125 ease-in-out">
                                    <Image 
                                        alt="BTC" 
                                        draggable={false} 
                                        loading="lazy" 
                                        width="16" 
                                        height="16" 
                                        decoding="async" 
                                        src="/images/btc-fill.svg" 
                                        style={{ color: "transparent" }}
                                    />
                                    <span className="text-[12px] font-normal">$88.8K</span>
                                </button>
                            </div>
                            
                            <div className="hidden 2xl:flex">
                                <button className="text-[#497493] flex flex-row flex-shrink-0 h-[24px] px-[0px] gap-[2px] justify-start items-center hover:brightness-110 transition-all duration-125 ease-in-out">
                                    <Image 
                                        alt="ETH" 
                                        draggable={false} 
                                        loading="lazy" 
                                        width="16" 
                                        height="16" 
                                        decoding="async" 
                                        src="/images/eth-fill.svg" 
                                        style={{ color: "transparent" }}
                                    />
                                    <span className="text-[12px] font-normal">$3031</span>
                                </button>
                            </div>
                            
                            <div className="hidden lg:flex">
                                <button className="text-[#14F195] flex flex-row flex-shrink-0 h-[24px] px-[0px] gap-[4px] justify-start items-center hover:brightness-110 transition-all duration-125 ease-in-out">
                                    <Image 
                                        alt="SOL" 
                                        draggable={false} 
                                        loading="lazy" 
                                        width="16" 
                                        height="16" 
                                        decoding="async" 
                                        src="https://assets.coingecko.com/coins/images/4128/large/solana.png" 
                                        style={{ color: "transparent" }}
                                    />
                                    <span className="text-[12px] font-normal">$126.1</span>
                                </button>
                            </div>
                        </div>
                        
                        <div className="flex flex-row flex-shrink-0 gap-[8px] justify-end items-center">
                            <div className="hidden 2xl:flex w-[1px] h-[20px] bg-primaryStroke flex-shrink-0"></div>
                            
                            <div className="flex flex-row h-[24px] xl:px-[8px] gap-[4px] justify-start items-center rounded-[4px] text-primaryGreen xl:bg-primaryGreen/20">
                                <div className="flex flex-row gap-[4px] justify-start items-center">
                                    <div className="bg-primaryGreen/20 w-[12px] h-[12px] rounded-full flex flex-row gap-[4px] justify-center items-center">
                                        <div className="bg-primaryGreen w-[8px] h-[8px] rounded-full"></div>
                                    </div>
                                </div>
                                <span className="hidden xl:flex text-[12px] font-medium">Connection is stable</span>
                            </div>
                            
                            <div className="relative flex">
                                <div data-state="closed" className="w-full">
                                    <button className="flex items-center gap-1 px-2 h-[24px] text-[12px] font-medium rounded hover:bg-secondaryStroke/40 text-textSecondary transition-colors duration-150">
                                        <span>GLOBAL</span>
                                        <ChevronDown size={16} className="text-[14px]" />
                                    </button>
                                </div>
                            </div>
                            
                            <div className="w-[1px] h-[20px] bg-primaryStroke flex-shrink-0"></div>
                            
                            <div className="text-textSecondary flex flex-row gap-[8px] justify-start items-center">
                                <button className="flex items-center justify-center w-[24px] h-[24px] rounded-[4px] transition-colors duration-150 ease-in-out text-textSecondary hover:bg-secondaryStroke/40">
                                    <Layout size={16} className="text-sm" />
                                </button>
                                
                                <button className="text-[12px] hover:bg-secondaryStroke/40 flex items-center gap-1 justify-center w-[24px] h-[24px] rounded-[4px] transition-colors duration-150 ease-in-out">
                                    <Bell size={16} className="text-sm" />
                                </button>
                                
                                <button className="text-[12px] hover:bg-secondaryStroke/40 flex items-center gap-1 justify-center w-[24px] h-[24px] rounded-[4px] transition-colors duration-150 ease-in-out">
                                    <Palette size={16} className="text-sm" />
                                </button>
                                
                                <div className="hidden md:flex w-[1px] h-[20px] bg-primaryStroke flex-shrink-0"></div>
                                
                                <div className="hidden md:flex flex-row gap-[16px] justify-start items-center">
                                    <Link 
                                        href="https://discord.gg/axiomtrade" 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="hover:opacity-80"
                                    >
                                        <span className="text-sm">💬</span>
                                    </Link>
                                    <Link 
                                        href="https://x.com/axiomexchange" 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="hover:opacity-80"
                                    >
                                        <Twitter size={16} className="text-sm" />
                                    </Link>
                                </div>
                                
                                <Link 
                                    href="https://docs.axiom.trade/" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="hidden md:flex flex-row gap-[2px] h-[24px] px-[8px] justify-start items-center rounded-[4px] hover:bg-hoverPrimary"
                                >
                                    <FileText size={16} className="text-xs" />
                                    <span className="hidden lg:flex text-xs font-normal">Docs</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
