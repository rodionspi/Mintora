import type { ReactNode } from "react";
import { brand } from "@/config/brand";
import { LayoutContainer } from "./LayoutContainer";

const partners = Array.from({ length: 8 }, (_, index) => ({
  id: index,
  name: "Blazarex",
  logo: imgBlazarex,
}));

export function EcosystemPartnersSection() {
  const loopedPartners = [...partners, ...partners];

  return (
    <section className="partners-marquee bg-white py-16 xs:py-20 sm:py-24 m-0">
      <LayoutContainer>
        <div className="text-center">
          <h2 className="font-['Inter_Tight'] font-bold text-[#20102b] mb-4 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.05]">
            Ecosystem & Partners
          </h2>
          <p className="font-['Inter_Tight'] font-bold text-[#3b2c4a] text-[14px] sm:text-[16px] 2xl:text-[20px] mb-2 w-[254px] sm:w-[470px] 2xl:w-[558px] mx-auto">
            LUSD is part of the Blazarex ecosystem.
          </p>
          <p className="font-['Inter_Tight'] text-center mx-auto text-[#5c4d67] text-[14px] sm:text-[16px] 2xl:text-[20px] mb-8 xs:mb-10 sm:mb-12 w-[254px] sm:w-[470px] 2xl:w-[558px] mx-auto">
            We work with banks, OTC operators, and tokenization platforms that build a bridge between cryptocurrency and fiat.
          </p>
        </div>

        <div className="relative mt-10 sm:mt-14 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-white/0 z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-white/0 z-10" />

          <div
            className="group relative overflow-hidden py-8 sm:py-10"
            role="region"
            aria-label="Ecosystem partners carousel"
          >
            <div className="flex items-center gap-2 partners-carousel">
              {loopedPartners.map((partner, index) => (
                <div key={`${partner.id}-${index}`} className="flex-shrink-0 w-[320px] h-[220px]">
                  <div className="w-[320px] h-[220px] rounded-2xl bg-[#f5f3f7] flex items-center justify-center w-full shadow-sm px-6">
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-w-[190px] opacity-80 filter grayscale"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
