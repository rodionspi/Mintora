import { brand } from "@/config/brand";
import { LayoutContainer } from "./LayoutContainer";
import imgImage45 from "@/assets/b0d33cb3afe826bbe730fb8fe9fdddf755cee226.png"

function MethodCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="relative backdrop-blur-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.1)] rounded-[20px] p-6 xs:p-8 sm:p-10 lg:p-8 min-h-[220px] xs:min-h-[239px] overflow-hidden sm:m-auto sm:w-[540px] lg:w-full">

      <div className="relative z-10 flex flex-row items-start justify-between gap-5 xs:gap-6 sm:gap-8 text-left">
        <div className="flex-1 flex flex-col items-start justify-between h-[170px] sm:w-auto">
          <h3 className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-[20px] xl:text-[24px] 2xl:text-[28px] tracking-tight mb-3 xs:mb-4 sm:mb-6">
            {title}
          </h3>
          <button className="font-['Inter_Tight'] font-bold text-white underline decoration-solid tracking-tight hover:opacity-80 transition-opacity">
            Explore→
          </button>
        </div>
        <div className="flex-shrink-0">
          <img alt="" className="w-[150px] h-[130px] xs:w-[160px] xs:h-[145px] sm:w-[184px] sm:h-[167px] object-cover" src={imgImage45} />
        </div>
      </div>
    </div>
  );
}

export function SecureTransferSection() {
  const methods = [
    { title: "First Method", description: "Explore→" },
    { title: "Second Method", description: "Explore→" },
    { title: "Additional Safety Features", description: "Explore→" },
  ];

  return (
    <section className="relative bg-black rounded-t-4xl py-16 xs:py-20 sm:py-60">
      <LayoutContainer>
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-4 xs:mb-6 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2]">
          Secure Transfer System (STS)
        </h2>

        <p className="font-['Inter_Tight'] font-normal text-center mx-auto text-white text-[14px] lg:text-[16px] 2xl:text-[20px] tracking-tight mb-8 xs:mb-12 sm:mb-16 w-[191px] sm:w-[267px] 2xl:w-[380px]">
          <span className="font-['Inter_Tight'] font-bold">Our system ensures zero risk</span> of losing funds during transfers.
        </p>

        {/* Methods Grid */}
        <div className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
            {methods.map((method, index) => (
              <MethodCard key={index} title={method.title} description={method.description} />
            ))}
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
