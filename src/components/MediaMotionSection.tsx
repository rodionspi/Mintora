import imgMediaPoster from "@/assets/media-poster.svg";
import { brand } from "@/config/brand";
import { LayoutContainer } from "./LayoutContainer";

export function MediaMotionSection() {
  return (
    <section className="relative bg-white py-16 xs:py-20 sm:py-24">
      <LayoutContainer>
        <div>
          <h2 className="font-['Inter_Tight'] text-center font-bold text-[#141214] mb-4 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2]">
            Media & Motion
          </h2>
          <p className="font-['Inter_Tight'] font-normal text-center mx-auto text-[#403A42] text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight mb-8 xs:mb-12 sm:mb-16  w-[259px] sm:w-[496px] md:w-[605px] lg:w-[470px] 2xl:w-[646px] mx-auto">
            See how it works: a short film on how {brand.ticker} connects your bank account to the blockchain.
          </p>

          <div className="relative rounded-[30px] mx-auto xs:rounded-[36px] overflow-hidden shadow-[0_40px_80px_rgba(5,5,5,0.35)] w-[288px] h-[169px] sm:w-[520px] sm:h-[308px] md:w-[840px] md:h-[494px] xl:w-[1024px] xl:h-[600px] 2xl:w-[1280px] 2xl:h-[750px]">
            <img alt="" className="w-full h-full object-cover" src={imgMediaPoster} />
            <div className="absolute inset-0 bg-black/55" />
            <button className="absolute inset-0 flex items-center justify-center" aria-label="Play video">
              <span className="flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-[#A40808] text-white text-2xl sm:text-3xl font-bold">
                ▶
              </span>
            </button>
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
