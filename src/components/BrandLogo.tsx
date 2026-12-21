import coinFace from "@/assets/brand/coin.svg";
import { brand } from "@/config/brand";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <a href="" className={`flex items-center gap-3 ${className}`} aria-label={`${brand.name} – back to top`}>
      <img src={coinFace} alt="" className="h-10 w-10" />
      <span className="font-['Inter_Tight'] font-bold text-white text-[22px] tracking-tight">{brand.name}</span>
    </a>
  );
}
