import type { ReactNode } from "react";
import type { Crumb } from "@/components/layout/Breadcrumbs";
import { Media } from "@/components/media/Media";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { withHighlight } from "@/components/ui/withHighlight";
import { splitLead } from "@/content/answers";
import { SplitHero } from "./SplitHero";

type PageHeroProps = {
  crumbs: Crumb[];
  title: string;
  /** One word of the title shown in orange with the swoosh. */
  highlight?: string;
  /** A plain string is shortened in the hero; its remaining sentences follow in a strip below. */
  intro: ReactNode;
  /** Primary action, optionally a secondary one beside it. */
  actions?: ReactNode;
  /** Media slot for the photo; or pass `visual` for a custom element. */
  slotId?: string;
  visual?: ReactNode;
  /** Topic for the WhatsApp alternative next to the actions; defaults to the page crumb. false hides it. */
  whatsapp?: string | false;
};

/** Inner-page hero: breadcrumbs, H1, lead, actions and an optional photo to the edge of the screen. */
export function PageHero({ crumbs, title, highlight, intro, actions, slotId, visual, whatsapp }: PageHeroProps) {
  const topic = whatsapp === false ? null : (whatsapp ?? crumbs[crumbs.length - 1]?.label);
  const split = typeof intro === "string" ? splitLead(intro) : null;
  return (
    <>
      <SplitHero
        crumbs={crumbs}
        title={withHighlight(title, highlight)}
        framed={Boolean(visual)}
        media={visual ?? (slotId ? <Media slot={slotId} panel="blue" fill priority sizes="(min-width: 1024px) 50vw, 100vw" /> : undefined)}
      >
        <div className="text-lead text-ink-500">{split ? <p>{split.lead}</p> : intro}</div>
        {actions && (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {actions}
            {topic && <WhatsAppButton topic={topic} variant="ghost" />}
          </div>
        )}
      </SplitHero>
      {split?.rest && (
        <div className="bg-silver-50 py-12 lg:py-16">
          <div className="container-x">
            <p className="max-w-[48ch] text-lg lg:text-2xl lg:leading-snug">{split.rest}</p>
          </div>
        </div>
      )}
    </>
  );
}
