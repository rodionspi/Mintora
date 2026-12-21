import { brand } from "@/config/brand";
import { LayoutContainer } from "./LayoutContainer";

export function JoinLivingEconomySection() {
  return (
    <section className="relative rounded-4xl bg-[#050505] py-16 xs:py-20 sm:py-40 overflow-hidden m-2">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(164,8,8,0.45),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(20,20,20,0.85),#050505)]" />
      <LayoutContainer className="relative z-10">
        <div className="flex flex-col items-center xl:flex-col gap-20 text-center">
          <div className="flex-1">
            <p className="font-['Inter_Tight'] font-bold text-white text-[42px] xs:text-[52px] sm:text-[72px] lg:text-[110px] leading-[1.05] mb-4 sm:mb-6">
              Join the <br className="hidden sm:block" />
              Living Economy.
            </p>
            <p className="font-['Inter_Tight'] text-white font-normal text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight mb-2 max-w-[200px] sm:max-w-[400px] mx-auto">
              <span className="font-bold">Connect to a new payment infrastructure</span> where money lives on the blockchain.
            </p>
          </div>
          <div className="flex-1 flex flex-col sm:flex-row items-start justify-start gap-4">
            <button className="inline-flex w-[222px] sm:w-[230px] lg:w-[241px] 2xl:w-[260px] h-[72px] sm:h-[86px] 2xl:h-[92px] items-center justify-center gap-2.5 px-10 sm:px-12 py-4 sm:py-5 rounded-full bg-gradient-to-r from-[#A40808] to-[#FB5D5F] border backdrop-blur-xl hover:opacity-90 transition-all">
              <span className="font-['Inter_Tight'] font-bold text-white text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight">Get Life AED</span>
              <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">→</span>
            </button>

            <button className="inline-flex w-[222px] sm:w-[230px] lg:w-[241px] 2xl:w-[260px] h-[72px] sm:h-[86px] 2xl:h-[92px] items-center justify-center gap-2.5 px-10 sm:px-12 py-4 sm:py-5 rounded-full border border-white/20 bg-white hover:bg-white/10 transition-all">
              <span className="font-['Inter_Tight'] font-bold text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight bg-gradient-to-r from-[#A40808] to-[#E32829] bg-clip-text text-transparent">Contact Team</span>
              <span className="font-['Inter_Tight'] font-bold tracking-tight text-[#FB5D5F]">→</span>
            </button>
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
