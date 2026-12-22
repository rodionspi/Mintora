import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useState } from "react";
import { brand } from "@/config/brand";
import { LayoutContainer } from "./LayoutContainer";

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-[rgba(255,255,255,0.1)] pb-5 xs:pb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-start gap-4 sm:gap-6 text-left hover:opacity-80 transition-opacity"
        aria-expanded={isOpen}
      >
        <div className="flex-1">
          <h4 className="font-['Inter_Tight'] font-bold text-white text-[18px] sm:text-[24px] 2xl:text-[28px] tracking-tight mb-1 sm:mb-2">
            {question}
          </h4>
          {isOpen && (
            <p className="font-['Inter_Tight'] font-normal opacity-80 text-white text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight mt-2 xs:mt-3 sm:mt-4">
              {answer}
            </p>
          )}
        </div>
        <span className="font-['Inter_Tight'] font-bold text-white text-lg xs:text-xl sm:text-2xl flex-shrink-0">
          {isOpen ? <ArrowUpRight /> :  <ArrowRight />}
        </span>
      </button>
    </div>
  );
}

export function FAQSection() {
  const faqs = [
    {
      question: `What is ${brand.ticker}?`,
      answer: `${brand.ticker} (${brand.token}) is a digital euro on the blockchain. Every token is backed 1:1 by euros held at licensed partner banks, so it keeps a stable value while moving at internet speed.`,
    },
    {
      question: "Where can I buy it?",
      answer: `You can buy ${brand.ticker} on partner exchanges with cryptocurrency, or directly via SEPA bank transfer with euros.`,
    },
    {
      question: "How can I be sure the token is backed?",
      answer: "An independent auditor attests the reserves every month, and the token supply can be checked on-chain at any time. All reports are published in the Legal & Audit section.",
    },
    {
      question: `Is ${brand.name} a real product?`,
      answer: `No. ${brand.name} is a fictional brand created for a design and front-end portfolio project. No tokens exist and nothing can be bought.`,
    },
  ];

  return (
    <section className="relative bg-black py-16 xs:py-20 sm:py-24 mb-16 sm:mb-24">
      <LayoutContainer>
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-6 xs:mb-10 sm:mb-16 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2]">
          FAQ
        </h2>

        {/* FAQ List */}
        <div className="space-y-6 xs:space-y-8 lg:max-w-[1024px] 2xl:max-w-[1200px] mx-auto">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </LayoutContainer>
    </section>
  );
}
