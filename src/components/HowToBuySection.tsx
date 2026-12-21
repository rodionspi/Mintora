import imgImage45 from "@/assets/b0d33cb3afe826bbe730fb8fe9fdddf755cee226.png";
import svgPaths from "../imports/svg-grkv14oa4q";
import { brand } from "@/config/brand";
import imgImage45 from "@/assets/b0d33cb3afe826bbe730fb8fe9fdddf755cee226.png"
import { LayoutContainer } from "./LayoutContainer";

function BuyMethodCard({
  title,
  steps,
}: {
  title: string;
  steps: { text: string; boldPart?: string }[];
}) {
  return (
    <div className="relative backdrop-blur-xl bg-[#FFFFFF]/4 rounded-[20px] p-10 overflow-hidden max-xs:min-w-[260px]">

      <div className="relative z-10 flex flex-col sm:flex-row items-start gap-0 lg:gap-0 xl:gap-10">
        {/* Left Content */}
        <div className="flex-1 flex flex-col items-start justify-between h-[330px] sm:w-[200px]">
          <h3 className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-[22px] xs:text-[24px] sm:text-[28px] tracking-tight mb-4 xs:mb-6 sm:mb-8">
            {title}
          </h3>

          <div className="relative space-y-6 mb-6 xs:mb-8 w-[200px] h-auto 2xl:w-[250px]">
            {steps.map((step, index) => (
              <div key={index} className="relative flex items-start gap-4">
                
                {/* Контейнер для точки и линии */}
                <div className="relative flex flex-col items-center flex-shrink-0 pt-2">
                  {/* Точка */}
                  <div className="w-[11px] h-[11px] rounded-full bg-white z-10" />
                  
                  {/* Линия: рисуется только если это НЕ последний элемент */}
                  {index < steps.length - 1 && (
                    <div
                      className="absolute top-3 bottom-[-70px] xl:bottom-[-70px] 2xl:bottom-[-75px] w-[3px] bg-white buy-connector-line"
                    />
                  )}
                </div>

                {/* Текст */}
                <p className="font-['Inter_Tight'] font-bold opacity-80 text-white text-[16px] 2xl:text-[20px] tracking-tight">
                  {step.boldPart ? (
                    <>
                      <span className="font-['Inter_Tight'] font-normal">{step.text.split(step.boldPart)[0]}</span>
                      {step.boldPart}
                      <span className="font-['Inter_Tight'] font-normal">{step.text.split(step.boldPart)[1]}</span>
                    </>
                  ) : (
                    step.text
                  )}
                </p>
              </div>
            ))}
          </div>

          <button className="font-['Inter_Tight'] font-bold text-white text-base sm:text-lg underline decoration-solid tracking-tight hover:opacity-80 transition-opacity">
            Buy Life USD→
          </button>
        </div>
        {/* Right Image */}
        <div className="flex-shrink-0 self-center xs:self-end sm:self-center md:self-end">
          <img alt="" className="w-[200px] h-[180px] sm:w-[241px] sm:h-[264px] md:w-[300px] md:h-[300px] lg:w-[220px] lg:h-[220px] xl:w-[305px] xl:h-[305px] 2xl:w-[305px] 2xl:h-[305px] object-cover" src={imgImage45} />
        </div>
      </div>
    </div>
  );
}

export function HowToBuySection() {
  return (
    <section className="relative bg-[#050505] rounded-t-4xl py-16 sm:py-24 overflow-hidden m-0">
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
      <LayoutContainer className="relative z-10">
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-center mb-4 xs:mb-6 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2]">
          <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">How to Buy </span>
          <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Life AED</span>
        </h2>

        <p className="font-['Inter_Tight'] font-normal text-center mx-auto text-white text-[14px] lg:text-[16px] 2xl:text-[20px] tracking-tight mb-8 xs:mb-10 sm:mb-16 max-w-[420px]">
          There are<span className="font-['Inter_Tight'] font-bold"> two ways to buy:</span>
        </p>

        {/* Buy Methods Grid */}
        <div className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
            <BuyMethodCard
              title="With cryptocurrency"
              steps={[
                { text: "Go to a partner DEX or exchange.", boldPart: "DEX or exchange" },
                { text: "Swap USDT/USDC for Life USD.", boldPart: "Swap" },
              ]}
            />
            <BuyMethodCard
              title="With fiat"
              steps={[
                { text: "Make a bank transfer in suitable currency", boldPart: "Make a bank transfer" },
                { text: "Receive Life AED to your wallet", boldPart: "Receive Life AED" },
              ]}
            />
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
