import { brand } from "@/config/brand";
import { LayoutContainer } from "./LayoutContainer";

export function TokenSupplySection() {
  // Fictional demo figures
  const stats = [
    { value: "€412M", label: "CIRCULATING SUPPLY" },
    { value: "102%", label: "RESERVE RATIO" },
    { value: "€1.9B", label: "30-DAY VOLUME" },
    { value: "48K", label: "HOLDERS" },
    { value: "6", label: "CHAINS" },
    { value: "2.4s", label: "AVG. SETTLEMENT" },
  ];

  return (
    <section className="relative w-full bg-black rounded-t-4xl py-16 sm:py-35 m-0">
      <LayoutContainer>
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-5 xs:mb-8 sm:mb-12 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2]">
          Token Supply Overview
        </h2>

        {/* Price Display */}
        <div className="flex flex-wrap items-center justify-center gap-2 xs:gap-3 sm:gap-4 mb-6 xs:mb-8">
          <span className="font-['Inter_Tight'] font-bold text-white text-[20px] sm:text-[28px] lg:text-[44px] 2xl:text-[52px] tracking-tight">{brand.token}</span>
          <span className="font-['Inter_Tight'] font-bold text-white text-[20px] sm:text-[28px] lg:text-[44px] 2xl:text-[52px] tracking-tight">=</span>
          <span className="font-['Inter_Tight'] font-bold text-white text-[20px] sm:text-[28px] lg:text-[44px] 2xl:text-[52px] tracking-tight">{brand.price}</span>
        </div>

        {/* Description */}
        <div className="mb-8 xs:mb-10 sm:mb-12 opacity-80 text-white max-w-[800px] mx-auto text-center w-[230px] sm:w-[325px] 2xl:w-[406px]">
          <p className="font-['Inter_Tight'] font-normal text-[14px] lg:text-[16px] 2xl:text-[20px] mb-2"><span className="font-bold">Don't trust — verify.</span> Supply, reserves and transfers are public on-chain for anyone to check.</p>
        </div>

        <div className="flex justify-center mx-auto mb-6 xs:mb-8 sm:mb-12 w-full sm:w-[400px]">
          <button className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-8 sm:px-10 py-7 sm:py-7 rounded-full bg-gradient-to-r from-[#A40808] to-[#FB5D5F] border backdrop-blur-xl hover:opacity-90 transition-all text-[14px] md:text-[16px] 2xl:text-[20px]">
            <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">View on Blockchain Explorer</span>
            <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">→</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="from-white/5 to-white/10 backdrop-blur-sm rounded-[32px] py-5 xs:py-6 sm:py-10 lg:py-10 mb-6 xs:mb-8 mt-6 xs:mt-8 sm:mt-16 mx-auto w-full">
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 md:flex md:flex-wrap md:justify-center gap-5 sm:gap-2 md:gap-0 lg:justify-between lg:gap-8 2xl:gap-8 w-full">
            {stats.map((stat, index) => (
              <div
              key={index}
                className={`flex flex-col items-center text-center gap-3 md:w-[120px] lg:w-auto
                ${index === 3 || index === 4 ? "md:ml-8 lg:ml-0" : ""}`}
              >

              <p className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-[42px] lg:text-[52px] 2xl:text-[72px] tracking-tight text-center ">
                {stat.value}
              </p>
              <p className="font-['Inter_Tight'] md:w-[90%] lg:w-auto font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent tracking-tight text-center break-words text-[14px] lg:text-[16px] 2xl:text-[18px]">
                {stat.label}
              </p>
              </div>
            ))}
            </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
