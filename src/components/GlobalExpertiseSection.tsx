import imgCirrova from "@/assets/expertise/cirrova.svg";
import imgIronvale from "@/assets/expertise/ironvale.svg";
import imgTokenwerk from "@/assets/expertise/tokenwerk.svg";
import imgSolvane from "@/assets/expertise/solvane.svg";
import imgArdmoor from "@/assets/expertise/ardmoor.svg";
import { brand } from "@/config/brand";
import { LayoutContainer } from "./LayoutContainer";

function ExpertiseCard({
  company,
  description,
  logo,
}: {
  company: string | React.ReactNode;
  description: string;
  logo: string;
}) {
  return (
    <div className="border-b border-[rgba(255,255,255,0.2)] py-6 xs:py-8 flex items-center gap-4 xs:gap-6">
      <img alt="" className="w-[44px] h-[44px] xs:w-[52px] xs:h-[52px] object-cover flex-shrink-0" src={logo} />
      <div className="flex-1">
        <h4 className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-[16px] sm:text-[24px] tracking-tight mb-1 xs:mb-2">
          {company}
        </h4>
        <p className="font-['Inter_Tight'] font-medium opacity-80 text-white text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight">
          {description}
        </p>
      </div>
    </div>
  );
}

export function GlobalExpertiseSection() {
  // Fictional companies; any resemblance to real organisations is coincidental.
  const companies = [
    {
      company: "Cirrova Cloud",
      description: "Experts in cloud solutions and cybersecurity.",
      logo: imgCirrova,
    },
    {
      company: (
        <>
          Ironvale <br />
          Industries
        </>
      ),
      description: "Specialists in infrastructure and risk management.",
      logo: imgIronvale,
    },
    {
      company: "Tokenwerk",
      description: "Leading architects of tokenization systems.",
      logo: imgTokenwerk,
    },
    {
      company: "Solvane Energy",
      description: "Experts in sustainable energy and financial models.",
      logo: imgSolvane,
    },
    {
      company: (
        <>
          Ardmoor <br />
          Executive <br />
          MBA Alumni
        </>
      ),
      description: "International strategic management and finance.",
      logo: imgArdmoor,
    },
  ];

  return (
    <section className="relative bg-[#141414]/70 rounded-t-4xl py-16 xs:py-20 sm:py-24 overflow-hidden">
      {/* Gradient Blob */}
      <div className="absolute top-64 w-[2920px] h-[2920px] opacity-4">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1620 1620">
          <g filter="url(#filter0_f_expertise)" opacity="0.06">
            <circle cx="810" cy="810" fill="url(#paint0_linear_expertise)" r="460" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1620" id="filter0_f_expertise" width="1620" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_expertise" stdDeviation="175" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_expertise" x1="350" x2="1270" y1="350" y2="1270">
              <stop stopColor="#E2B9EB" />
              <stop offset="0.5" stopColor="#ECECF8" />
              <stop offset="1" stopColor="#B3E1EE" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <LayoutContainer className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          {/* Left Column */}
          <div>
            <h2 className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-5 xs:mb-6 sm:mb-8 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2]">
              Proven expertise, <br />
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                built for trust.
              </span>
            </h2>

            <div className="font-['Inter_Tight'] font-medium text-white text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight mb-8 xs:mb-10 sm:mb-12 max-w-[505px]">
              <p className="font-['Inter_Tight'] font-bold mb-4">
                Our team brings experience from leading players in cloud, infrastructure, energy and finance:
              </p>
              <p>
                The {brand.name} team combines the discipline of large enterprises with the speed of startups to build a new kind of digital euro.
              </p>
            </div>

            <button className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-8 xs:px-10 sm:px-16 py-4 xs:py-5 sm:py-8 rounded-full bg-gradient-to-r from-[#A40808] via-[#E32829] to-[#FB5D5F] border backdrop-blur-xl hover:opacity-90 transition-all">
              <span className="font-['Inter_Tight'] font-bold text-white text-lg sm:text-xl tracking-tight">Start Now</span>
              <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">→</span>
            </button>
          </div>

          {/* Right Column - Companies */}
          <div className="space-y-3 xs:space-y-4">
            {companies.map((item, index) => (
              <ExpertiseCard key={index} company={item.company} description={item.description} logo={item.logo} />
            ))}
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
