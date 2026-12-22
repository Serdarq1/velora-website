"use client";

import { FaWhatsapp } from "react-icons/fa6";

import Afis from "./Afis";
import Dergi from "./Dergi";
import Duvar from "./Duvar";
import Menu from "./Menu";
import type { TemplateProps } from "./parts";
import { useDraft } from "./draft";
import { instagramHref } from "./view";
import Vitrin from "./Vitrin";

const TEMPLATES = { vitrin: Vitrin, afis: Afis, dergi: Dergi, duvar: Duvar, menu: Menu };

/**
 * The whole page as one client component. As server components, a long page reaches the browser in several pieces of
 * data; when React starts between two of them it finds a mismatch and builds the page a second time.
 */
export default function SitePage({ data: saved, view: base, framed }: TemplateProps & { framed: boolean }) {
  const data = useDraft(saved, framed);
  const view = { ...base, instagramHref: instagramHref(data.site) };
  const Template = TEMPLATES[data.site.template] ?? Vitrin;
  return (
    <>
      {data.site.announcement ? <p className="announce">{data.site.announcement}</p> : null}
      <Template data={data} view={view} />
      {view.chatHref ? (
        <a className="chat" href={view.chatHref} target="_blank" rel="noopener noreferrer" aria-label={view.t.chat} title={view.t.chat}><FaWhatsapp size={32} aria-hidden /></a>
      ) : null}
    </>
  );
}
