import { deckMetas, scriptRegistry } from "~/decks";
import { getStudySlugs } from "~/lib/study";
import { DeckSearchList } from "~/components/ui/DeckSearchList";

export const metadata = {
  title: "SQA Slide Hub — Programming Hero",
  description:
    "Interactive 16:9 presentation engine for the SQA Course by Programming Hero",
};

export default function HomePage() {
  return (
    <DeckSearchList
      decks={deckMetas}
      scriptSlugs={Object.keys(scriptRegistry)}
      studySlugs={getStudySlugs()}
    />
  );
}
