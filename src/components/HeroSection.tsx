import svgPaths from "../imports/svg-grkv14oa4q";
import { brand } from "@/config/brand";
import { Coin3D } from "./Coin3D";
import { LayoutContainer } from "./LayoutContainer";

export function HeroSection() {
  return (
    <section className="relative bg-[#050505] w-full overflow-hidden m-0">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-black opacity-20">
        <div className="absolute inset-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1605 1390">
            <g filter="url(#filter0_f_hero)" id="Vector 05">
              <path clipRule="evenodd" d={svgPaths.p3517ee40} fill="url(#paint0_linear_hero)" fillRule="evenodd" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1389.55" id="filter0_f_hero" width="1605" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_hero" stdDeviation="100" />
              </filter>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_hero" x1="802.5" x2="802.5" y1="200" y2="1189.55">
                <stop stopColor="#E3E0D8" />
                <stop offset="1" stopColor="#273441" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      {/* Content */}
      <LayoutContainer className="relative z-10 md:pt-10 pb-12 xs:pb-20 sm:pb-30">
        <div className="flex flex-col sm:flex-row items-start lg:items-start justify-start gap-10">
          {/* Left Column - Text Content */}
          <div className="w-full md:w-[400px] xl:w-[600px] lg:max-w-none text-left relative py-16 rounded-[28px] border-0 sm:rounded-none">
            {/* Badge */}
            <div className="inline-flex items-center justify-center px-5 py-2.5 rounded-md border border-[rgba(255,255,255,0.08)] mb-8 sm:mb-12 bg-[#A40808]/30">
              <p className="bg-gradient-to-r from-[#A40808] via-[#E32829] to-[#E32829] bg-clip-text font-['Inter_Tight'] font-bold text-transparent tracking-tight">
                {brand.token} — {brand.tagline}
              </p>
            </div>

            {/* Main Headline */}
            <h1 className="font-['Inter_Tight'] font-bold text-white text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] md:leading-[1.15] lg:leading-[1.2] mb-5 xs:mb-6 sm:mb-8">
              <span className="block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">{brand.ticker} —</span>
              <span className="block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">The Euro,</span>
              <span className="block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Rebuilt for</span>
              <span className="block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">the Internet</span>
            </h1>

            {/* Description */}
            <p className="font-['Inter_Tight'] font-bold opacity-80 text-white text-sm xs:text-base md:text-lg tracking-tight mb-12 sm:mb-12">
              Every {brand.ticker} is backed 1:1 by real euros <br />
              in the bank<span className="font-['Inter_Tight'] font-normal">, and moves anywhere in seconds.</span>
            </p>

            {/* CTA Button */}
            <div className="w-full">
              <div className="flex flex-col max-[500px]:w-full sm:flex-row items-center justify-start gap-3 sm:gap-4">
                <button className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-8 sm:px-20 py-7 sm:py-7 rounded-full bg-gradient-to-r from-[#A40808] to-[#FB5D5F] border backdrop-blur-xl hover:opacity-90 transition-all text-[14px] md:text-[16px] 2xl:text-[20px]">
                  <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">Get {brand.ticker}</span>
                  <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">→</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - 3D coin */}
          <div className="flex md:hidden lg:flex flex-1 order-1 lg:order-2 w-full items-start justify-start">
            <div className="w-full h-[280px] xs:h-[320px] sm:h-[420px] md:h-[480px] lg:h-[540px] lg:h-[640px] xl:h-[720px] relative rounded-[36px] flex items-center justify-center">
              <Coin3D className="w-[68%] max-w-[440px]" />
            </div>
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
