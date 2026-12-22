import { brand } from "@/config/brand";
import { BrandLogo } from "./BrandLogo";
import { LayoutContainer } from "./LayoutContainer";

export function SiteFooter() {
  return (
    <footer className="bg-black py-10 sm:py-12">
      <LayoutContainer>
        <div className="flex flex-col items-center gap-4 text-center">
          <BrandLogo />
          <p className="font-['Inter_Tight'] font-normal text-white/50 text-[13px] sm:text-[14px] tracking-tight max-w-[620px]">
            {brand.name} is a fictional brand. This website is a design and front-end portfolio project: no real tokens, no
            financial services and no investment advice.
          </p>
        </div>
      </LayoutContainer>
    </footer>
  );
}
