import type { ReactNode } from "react";
import { brand } from "@/config/brand";
import imgImage45 from "@/assets/b0d33cb3afe826bbe730fb8fe9fdddf755cee226.png"
import { LayoutContainer } from "./LayoutContainer";

function TargetCard({
  title,
  description,
  cta,
}: {
  title: string | ReactNode;
  description: string | ReactNode;
  cta: string;
}) {
  return (
    <div className="relative bg-[#f4f3f6] border border-[#f9f9f9] rounded-[20px] p-4 sm:p-6 lg:p-10 overflow-hidden flex flex-col max-xs:w-[320px] max-xs:min-w-[320px] max-xs:flex-shrink-0">
      <div className="absolute -bottom-32 -left-24 w-[443px] h-[443px] opacity-12">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1143 1143">
          <g filter="url(#filter0_f_forwhom)" opacity="0.12">
            <circle cx="571.5" cy="571.5" fill="url(#paint0_linear_forwhom)" r="221.5" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1143" id="filter0_f_forwhom" width="1143" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_forwhom" stdDeviation="175" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_forwhom" x1="350" x2="793" y1="350" y2="793">
              <stop stopColor="#E2B9EB" />
              <stop offset="0.5" stopColor="#ECECF8" />
              <stop offset="1" stopColor="#B3E1EE" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 flex-1 flex flex-row md:flex-col text-center lg:text-left">
        {/* Left Content */}
        <div className="flex-1 flex flex-col items-start justify-between max-h-[220px] gap-4 md:gap-6 lg:gap-8 mb-6 md:mb-0">
          <h3 className="font-['Inter_Tight'] text-start font-bold text-[16px] sm:text-[20px] lg:text-[24px] 2xl:text-[28px] tracking-tight">
            {title}
          </h3>

          <div className="font-['Inter_Tight'] text-start font-medium opacity-80 text-[#08020f] text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight">
            {description}
          </div>

          <button className="font-['Inter_Tight'] text-start font-bold bg-gradient-to-r from-[#141214] to-[#403A42] bg-clip-text text-transparent text-[14px] sm:text-[16px] 2xl:text-[20px] underline decoration-solid tracking-tight hover:opacity-80 transition-opacity">
            {cta}
          </button>
        </div>

        {/* Image */}
        <div className="mt-auto flex justify-center">
          <img alt="" className="w-[109px] h-[109px] sm:w-[210px] sm:h-[210px] md:w-[175px] md:h-[175px] xl:w-[291px] xl:h-[291px] 2xl:w-[347px] 2xl:h-[347px] object-cover" src={imgImage45} />
        </div>
      </div>
    </div>
  );
}

export function ForWhomSection() {
  const targets = [
    {
      title: "Individuals",
      description: (
        <>
          Save and transfer money <span className="font-['Inter_Tight'] font-bold">without banking restrictions.</span>
        </>
      ),
      cta: "How to Buy and Store LUSD →",
    },
    {
      title: "Businesses",
      description: (
        <>
          Conduct international transactions in cryptocurrency <span className="font-['Inter_Tight'] font-bold">while maintaining full legality and transparency.</span>
        </>
      ),
      cta: "How to Accept LUSD →",
    },
    {
      title: "Exchanges & Agents",
      description: (
        <>
          <span className="font-['Inter_Tight'] font-bold">
            Add Life AED to your platform <br />
          </span>
          and expand your clients' capabilities.
        </>
      ),
      cta: "Become a Partner →",
    },
  ];

  const mobileTargets = [...targets, ...targets];

  return (
    <section className="relative py-16 rounded-t-4xl xs:py-20 sm:py-24 bg-white m-0">
      <LayoutContainer>
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-[#141214] to-[#403A42] bg-clip-text text-transparent mb-16 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2]">
          For Whom
        </h2>

        {/* Cards Grid */}
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {targets.map((target, index) => (
              <TargetCard key={index} title={target.title} description={target.description} cta={target.cta} />
            ))}
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
