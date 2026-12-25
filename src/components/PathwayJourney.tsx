import { PATHWAYS } from "@/lib/content";
import { bySlug } from "@/lib/programmes";
import { PathwayCard } from "./PathwayCard";

/**
 * "Evin's signature executive journey": three pathway cards that rise in height and deepen in tone
 * from graduate to board level, on a shared baseline. Hover (or tap) slides a details sheet up inside each card.
 */
export function PathwayJourney() {
  return (
    <ol className="grid gap-5 lg:grid-cols-3 lg:items-end lg:gap-6">
      {PATHWAYS.map((pw, i) => (
        <li key={pw.slug} className="flex">
          <PathwayCard pw={pw} title={bySlug(pw.slug)?.title ?? pw.short} tone={i as 0 | 1 | 2} />
        </li>
      ))}
    </ol>
  );
}
