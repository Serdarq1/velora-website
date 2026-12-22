'use client'

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { faqItems } from "@/lib/faq";
import { ChevronDown } from "lucide-react";

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FaqItem = ({ question, answer, isOpen, onClick }: FaqItemProps) => {
  return (
    <div className={cn("bg-gray-100 mb-4 px-3 rounded-md cursor-pointer")}>
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between py-5 text-left transition-all"
      >
        <span className="text-base font-medium md:text-lg">{question}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 text-muted-foreground transition-transform duration-300",
            isOpen && "rotate-180"
          )}
        />
      </button>
      
      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden text-sm text-muted-foreground leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
};

interface FaqProps {
  classname?: string;
  locale?: "tr" | "en";
}

const Faq = ({ classname, locale = "tr" }: FaqProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isEnglish = locale === "en";

  const localizedItems = faqItems[locale];

  return (
    <section className={cn("px-4 py-20 sm:py-24", classname)}>
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">{isEnglish ? "Frequently asked questions" : "Sık Sorulan Sorular"}</h2>
        <div className="divide-y divide-gray-200">
          {localizedItems.map((item, index) => (
            <FaqItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export { Faq };
