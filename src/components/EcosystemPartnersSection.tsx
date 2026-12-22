import type { ReactNode } from "react";
import { brand } from "@/config/brand";
import { LayoutContainer } from "./LayoutContainer";

type Partner = {
  name: string;
  icon: ReactNode;
};

// Fictional partners: simple geometric marks drawn inline, so no logo files are needed.
const partners: Partner[] = [
  {
    name: "Brightwater Bank",
    icon: <path d="M2 9c2.5-2 5-2 7.5 0s5 2 7.5 0 3.5-1.5 5 0M2 15c2.5-2 5-2 7.5 0s5 2 7.5 0 3.5-1.5 5 0" />,
  },
  {
    name: "Northpeak OTC",
    icon: <path d="M2 20 9 6l4.5 7.5L16 10l6 10z" fill="currentColor" stroke="none" />,
  },
  {
    name: "Tessel Markets",
    icon: <path d="M12 2l4 4-4 4-4-4zM6 8l4 4-4 4-4-4zM18 8l4 4-4 4-4-4zM12 14l4 4-4 4-4-4z" fill="currentColor" stroke="none" />,
  },
  {
    name: "Arcfield Trust",
    icon: <path d="M3 20a9 9 0 0 1 18 0M7.5 20a4.5 4.5 0 0 1 9 0M2 20h20" />,
  },
  {
    name: "Quayside Pay",
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="M16 16l5 5" />
      </>
    ),
  },
  {
    name: "Corvid Exchange",
    icon: <path d="M3 8h16l-4-4M21 16H5l4 4" />,
  },
  {
    name: "Silverbirch Bank",
    icon: <path d="M4 20C4 11 10 4 20 4c0 10-7 16-16 16zM4 20l8.5-8.5" />,
  },
  {
    name: "Tokenwerk",
    icon: (
      <>
        <path d="M12 2.5l8.25 4.75v9.5L12 21.5l-8.25-4.75v-9.5z" />
        <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
      </>
    ),
  },
];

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
            {brand.ticker} is part of the {brand.ecosystem}.
          </p>
          <p className="font-['Inter_Tight'] text-center mx-auto text-[#5c4d67] text-[14px] sm:text-[16px] 2xl:text-[20px] mb-8 xs:mb-10 sm:mb-12 w-[254px] sm:w-[470px] 2xl:w-[558px] mx-auto">
            We partner with banks, OTC desks and tokenization platforms that bridge crypto and fiat.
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
                <div
                  key={`${partner.name}-${index}`}
                  className="flex-shrink-0 w-[320px] h-[220px]"
                  aria-hidden={index >= partners.length ? true : undefined}
                >
                  <div className="w-[320px] h-[220px] rounded-2xl bg-[#f5f3f7] flex items-center justify-center w-full shadow-sm px-6">
                    <div className="flex items-center gap-3 text-[#3b2c4a] opacity-80">
                      <svg
                        className="h-9 w-9 flex-shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {partner.icon}
                      </svg>
                      <span className="font-['Inter_Tight'] font-bold text-[22px] tracking-tight whitespace-nowrap">
                        {partner.name}
                      </span>
                    </div>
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
