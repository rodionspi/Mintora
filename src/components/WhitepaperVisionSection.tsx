import { brand } from "@/config/brand";
import imgDocumentVisual from "@/assets/b0d33cb3afe826bbe730fb8fe9fdddf755cee226.png";
import { LayoutContainer } from "./LayoutContainer";

function WhitepaperCard({
  title,
  cta,
}: {
  title: string;
  cta: string;
}) {
  return (
    <div className="rounded-[24px] border border-[#f1f1f3] bg-[#f4f3f6] z-10 flex flex-row items-start gap-0 lg:gap-0 xl:gap-10 max-xs:min-w-[300px] h-[281px] pl-6">
      <div className="flex-1 flex flex-col items-start justify-around gap-4 sm:gap-6 h-full">
        <p className="font-['Inter_Tight'] font-bold text-[#08020f] text-left text-[22px] xs:text-[24px] sm:text-[28px] tracking-tight ">
          {title}
        </p>
        <button className="font-['Inter_Tight'] font-bold text-base text-left sm:text-lg hover:opacity-80 transition-opacity">
          {cta}
        </button>
      </div>
      <div className="flex-shrink-0 self-center xs:self-end sm:self-center md:self-end">
        <img alt="" className="w-[111px] h-[111px] sm:w-[159px] sm:h-[159px] lg:w-[238px] lg:h-[238px] 2xl:w-[285px] 2xl:h-[285px] object-cover" src={imgDocumentVisual} />
      </div>
    </div>
  );
}

export function WhitepaperVisionSection() {
  const documents = [
    {
      title: "Project's Whitepaper",
      cta: "Download Whitepaper →",
    },
    {
      title: "Detailed Presentation",
      cta: "View Presentation →",
    },
  ];

  return (
    <section className="relative bg-white rounded-t-4xl py-16 sm:py-24 m-0">
      <LayoutContainer>
        <h2 className="font-['Inter_Tight'] font-bold text-[#141214] mb-4 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2] text-center">
          Whitepaper & Vision
        </h2>
        <p className="font-['Inter_Tight'] font-bold text-[#3b2c4a] text-[14px] sm:text-[16px] 2xl:text-[20px] mb-2 text-center w-[259px] sm:w-[496px] md:w-[605px] lg:w-[470px] 2xl:w-[646px] mx-auto">
          More than a token — an open payment network.
        </p>
        <p className="font-['Inter_Tight'] font-normal text-[#403A42] text-[14px] lg:text-[16px] 2xl:text-[20px] tracking-tight mb-8 xs:mb-12 sm:mb-16 max-w-[760px] text-center  w-[259px] sm:w-[496px] md:w-[605px] lg:w-[470px] 2xl:w-[646px] mx-auto">
          {brand.ticker} is part of the {brand.ecosystem}: an open settlement layer where banks, businesses and people move euros as easily as sending a message.
        </p>
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {documents.map((doc) => (
              <WhitepaperCard key={doc.title} title={doc.title} cta={doc.cta} />
            ))}
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
