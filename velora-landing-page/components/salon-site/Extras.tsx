import type { ReactNode } from "react";

import type { SectionKey } from "@/lib/salon-site";
import type { TemplateProps } from "./parts";

/** The sections an owner adds. Each design lends them its headings, spacing and corners. */
export function extras({ data, view }: TemplateProps, className = ""): Partial<Record<SectionKey, ReactNode>> {
  const { t } = view;
  const { faq } = data.site;
  return {
    team: data.team.length ? (
      <section id="ekip" className={`x-team ${className}`}>
        <h2>{t.team}</h2>
        <ul data-photos={data.team.some((person) => person.image_url) || undefined}>
          {data.team.map((person, index) => (
            <li key={index}>
              {person.image_url ? <img src={person.image_url} alt="" loading="lazy" decoding="async" /> : <span className="x-face" aria-hidden>{[...person.name][0]?.toLocaleUpperCase(data.site.language)}</span>}
              <p><strong>{person.name}</strong>{person.job_title ? <span>{person.job_title}</span> : null}</p>
            </li>
          ))}
        </ul>
      </section>
    ) : null,
    faq: faq.length ? (
      <section id="sss" className={`x-faq ${className}`}>
        <h2>{t.faq}</h2>
        <div>
          {faq.map((row, index) => (
            <details key={index}><summary>{row.question}</summary><p>{row.answer}</p></details>
          ))}
        </div>
      </section>
    ) : null,
  };
}
