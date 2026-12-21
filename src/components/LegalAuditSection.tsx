import imgImage45 from "@/assets/b0d33cb3afe826bbe730fb8fe9fdddf755cee226.png";
import { LayoutContainer } from "./LayoutContainer";
import imgImage45 from "@/assets/b0d33cb3afe826bbe730fb8fe9fdddf755cee226.png"

function DocumentCard({
  title,
  size = "normal",
}: {
  title: string | React.ReactNode;
  size?: "normal" | "large";
}) {
  return (
    <div
      className={`relative backdrop-blur-xl bg-[#FFFFFF]/4 border border-[rgba(255,255,255,0.1)] rounded-[20px] p-10 sm:p-8 lg:p-12 overflow-hidden max-xs:min-w-[260px]`}
    >

      <div className="relative z-10 flex flex-col h-full justify-between gap-2 sm:gap-8">
        <h3 className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-[22px] xs:text-[24px] sm:text-[28px] tracking-tight h-[100px] sm:h-[90px]">
          {title}
        </h3>

        <button className="font-['Inter_Tight'] font-bold text-white underline decoration-solid tracking-tight hover:opacity-80 transition-opacity self-start text-sm xs:text-base">
          To explore the document →
        </button>

        <div className="flex-1 flex items-center justify-center">
            <img alt="" className="w-[200px] h-[180px] xs:w-[220px] xs:h-[200px] sm:w-[241px] sm:h-[264px] md:w-[170px] md:h-[170px] lg:w-[250px] lg:h-[250px] xl:w-[305px] xl:h-[305px] 2xl:w-[305px] 2xl:h-[305px] object-cover" src={imgImage45} />
        </div>
      </div>
    </div>
  );
}

export function LegalAuditSection() {
  return (
    <section className="relative rounded-t-4xl bg-black py-16 sm:py-24">
      <LayoutContainer>
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-5 xs:mb-6 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2]">
          Legal & Audit
        </h2>

        <p className="font-['Inter_Tight'] font-normal text-center mx-auto text-white text-[14px] lg:text-[16px] 2xl:text-[20px] tracking-tight mb-10 xs:mb-12 sm:mb-16 w-[191px] sm:w-[450px] 2xl:w-[466px]">
          We openly publish all legal and technical documents to ensure full trust in Life USD.
        </p>

        {/* Cards */}
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <DocumentCard
              title={
                <>
                  Smart Contract <br />
                  Audit Report
                </>
              }
              size="large"
            />
            <DocumentCard
              title={
                <>
                  Legal <br />
                  Opinion (UAE)
                </>
              }
              size="large"
            />
            <DocumentCard 
            title={
                <>
                  Issuer's <br />
                  Registration <br />
                  Documents
                </>
              }
              size="large" />
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
