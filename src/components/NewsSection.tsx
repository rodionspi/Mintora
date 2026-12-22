import { useCallback, useEffect, useRef, useState } from "react";

import imgReserves from "@/assets/news/reserves.svg";
import imgNetworks from "@/assets/news/networks.svg";
import imgPartnership from "@/assets/news/partnership.svg";
import { brand } from "@/config/brand";
import { LayoutContainer } from "./LayoutContainer";

type NewsItem = {
  tag: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
};

// Fictional demo news
const newsItems: NewsItem[] = [
  {
    tag: "Transparency",
    date: "Dec 2, 2026",
    title: "November reserve attestation published",
    excerpt: `An independent audit confirms 102% reserve coverage for every ${brand.ticker} in circulation.`,
    image: imgReserves,
  },
  {
    tag: "Product",
    date: "Nov 18, 2026",
    title: `${brand.ticker} is now live on two more networks`,
    excerpt: `Holders can move ${brand.ticker} natively across six chains, with the same 1:1 backing on each.`,
    image: imgNetworks,
  },
  {
    tag: "Partnerships",
    date: "Oct 29, 2026",
    title: "Brightwater Bank opens SEPA Instant ramps",
    excerpt: `Business customers can now mint and redeem ${brand.ticker} directly from their euro accounts.`,
    image: imgPartnership,
  },
];

function NewsCard({ tag, date, title, excerpt, image }: NewsItem) {
  return (
    <div className="relative border border-[rgba(255,255,255,0.1)] bg-[#FFFFFF]/4 rounded-[20px] overflow-hidden xl:overflow-visible mx-auto">
      <div className="relative z-10 p-8 sm:p-10 flex flex-col justify-between h-full gap-4 sm:gap-16 lg:gap-8">
        {/* Image */}
        <div className="w-[200px] h-[133px] sm:w-[213px] sm:h-[133px] lg:w-[336px] lg:h-[190px] xl:w-[280px] 2xl:h-[250px] min-[1670px]:w-[420px] min-[1670px]:h-[350px] bg-white rounded-[24px] overflow-hidden mb-6 xs:mb-8 mx-auto">
          <img alt="" className="w-full h-full object-cover" src={image} />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col gap-2">
          <p className="font-['Inter_Tight'] font-semibold text-[#FB5D5F] text-[12px] sm:text-[14px] tracking-tight uppercase">
            {tag} · <time>{date}</time>
          </p>

          <h3 className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-[16px] sm:text-[20px] lg:text-[26px] 2xl:text-[28px] tracking-tight mb-3 xs:mb-4 sm:mb-6">
            {title}
          </h3>

          <p className="font-['Inter_Tight'] font-normal text-white text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight mb-5 xs:mb-6 sm:mb-8 flex-1">
            {excerpt}
          </p>

          <button className="font-['Inter_Tight'] font-bold text-white text-[14px] sm:text-[16px] 2xl:text-[20px] underline decoration-solid tracking-tight hover:opacity-80 transition-opacity self-start">
            Read more →
          </button>
        </div>
      </div>
    </div>
  );
}

export function NewsSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: false });

  const updateScrollState = useCallback(() => {
    const node = carouselRef.current;
    if (!node) return;

    const { scrollLeft, scrollWidth, clientWidth } = node;
    setCanScroll({
      left: scrollLeft > 0,
      right: scrollLeft + clientWidth < scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    updateScrollState();
    const node = carouselRef.current;
    if (!node) return;

    node.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      node.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const handleScroll = (direction: "left" | "right") => {
    const node = carouselRef.current;
    if (!node) return;

    const gap = parseFloat(getComputedStyle(node).gap || "0");
    const offset = node.clientWidth + gap;
    const delta = direction === "left" ? -offset : offset;

    node.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section className="relative rounded-t-4xl bg-black py-16 xs:py-20 sm:py-24 m-0">
      <LayoutContainer>
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-left md:text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-6 xs:mb-10 sm:mb-16 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2]">
          News & Transparency
        </h2>

        {/* News Grid */}
        <div className="relative flex flex-col w-full items-start">
          <div className="flex xl:hidden flex-row items-center gap-2 mb-6 sm:mb-10">
              <button
                aria-label="Scroll left"
                className=" flex z-20 flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.06)] backdrop-blur-md shadow-lg transition hover:bg-[rgba(255,255,255,0.12)] disabled:opacity-40 disabled:cursor-not-allowed"
                disabled={!canScroll.left}
                onClick={() => handleScroll("left")}
                type="button"
              >
                <span className="text-white text-xl">←</span>
              </button>

              <button
                aria-label="Scroll right"
                className=" flex z-20 flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.06)] backdrop-blur-md shadow-lg transition hover:bg-[rgba(255,255,255,0.12)] disabled:opacity-40 disabled:cursor-not-allowed"
                disabled={!canScroll.right}
                onClick={() => handleScroll("right")}
                type="button"
              >
                <span className="text-white text-xl">→</span>
              </button>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-2 xl:justify-center overflow-hidden xl:overflow-visible w-full snap-x snap-mandatory"
          >
            {newsItems.map((item) => (
              <div className="snap-start basis-full md:basis-1/2 xl:basis-1/3 shrink-0" data-news-card key={item.title}>
                <NewsCard {...item} />
              </div>
            ))}
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
