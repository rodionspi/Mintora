import { brand } from "@/config/brand";
import imgImage45 from "@/assets/b0d33cb3afe826bbe730fb8fe9fdddf755cee226.png"
import { LayoutContainer } from "./LayoutContainer";

function BenefitCard({ title, description, image }: { title: string | React.ReactNode; description: string | React.ReactNode; image: string }) {
  return (
    <div className="relative bg-[#f4f3f6] border border-[#f1f1f3] rounded-[20px] w-full p-4 sm:p-8 xl:p-8 overflow-hidden w-full sm:w-auto min-h-[280px] grid gap-2 xl:gap-8 grid-cols-1 sm:grid-cols-2">
      {/* Content */}
      <div className="relative z-10 flex flex-col h-full justify-between">
        <h3 className="font-['Inter_Tight'] font-bold text-[#08020f] text-[16px] sm:text-[20px] lg:text-[24px] 2xl:text-[28px] tracking-tight mb-3 xs:mb-4 sm:mb-6">
          {title}
        </h3>
        <div className="font-['Inter_Tight'] font-medium opacity-80 text-[#08020f] text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight space-y-2">
          {description}
        </div>
      </div>

      {/* Image */}
      <div className="relative z-10 flex justify-center lg:justify-end">
        <img alt="" className="w-[207px] h-[207px] md:w-[139px] md:h-[139px] xl:w-[265px] xl:h-[265px] 2xl:w-[287px] 2xl:h-[287px] object-cover" src={image} />
      </div>
    </div>
  );
}

export function CoreBenefitsSection() {
  const benefits = [
    {
      title: "1:1 Backed by Euro Reserves",
      description: (
        <>
          <p>
            Every {brand.ticker} is matched by one euro held in segregated bank accounts.{" "}
            <span className="font-['Inter_Tight'] font-bold">Reserves are attested every month.</span>
          </p>
        </>
      ),
    },
    {
      title: "Settles in Seconds",
      description: (
        <>
          <p>
            Send money across borders <span className="font-['Inter_Tight'] font-bold">in under three seconds, 24/7</span>,
            with no cut-off times and no correspondent banks.
          </p>
        </>
      ),
    },
    {
      title: "Fraud Response Built In",
      description: (
        <>
          <p>
            Our response team <span className="font-['Inter_Tight'] font-bold">reacts within minutes.</span> If funds are
            stolen, affected tokens can be frozen before they move on.
          </p>
        </>
      ),
    },
    {
      title: "Ready for Business",
      description: (
        <>
          <p>
            Pay suppliers, collect invoices and run payroll in {brand.ticker}{" "}
            <span className="font-['Inter_Tight'] font-bold">with full accounting and audit trails.</span>
          </p>
        </>
      ),
    },
  ];

  return (
    <section className="relative bg-white rounded-t-4xl py-16 sm:py-20 m-0">
      <LayoutContainer>
        {/* Header */}
        <h2 className="font-['Inter_Tight'] w-[200px] mx-auto sm:w-auto font-bold text-center bg-gradient-to-r from-[#141214] to-[#403A42] bg-clip-text text-transparent mb-4 xs:mb-6 sm:mb-8 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2]">
          Core Benefits
        </h2>

        <p className="font-['Inter_Tight'] mx-auto font-bold text-center opacity-80 text-[#08020f] text-[14px] lg:text-[16px] 2xl:text-[20px] tracking-tight mb-8 xs:mb-10 sm:mb-16 max-w-[800px]">
          {brand.ticker} bridges bank money and blockchains<span className="font-['Inter_Tight'] font-normal">, so companies and people can pay, get paid and settle trade across borders, fully within the legal framework.</span>
        </p>

        {/* Benefits Grid */}
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mx-auto">
            {benefits.map((benefit, index) => (
              <BenefitCard key={index} title={benefit.title} description={benefit.description} image={imgImage45} />
            ))}
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
