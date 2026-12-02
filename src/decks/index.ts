import type { Deck, DeckMeta } from "~/lib/types";
import type { ScriptSlide } from "~/lib/script";
import { meta as meta01 } from "./01_sqa_foundations_mindset_career/meta";
import { meta as meta02 } from "./02_sdlc_models_waterfall_vmodel_iterative/meta";
import { meta as meta03 } from "./03_agile_scrum_qa_role_in_sprints/meta";
import { meta as meta04 } from "./04_stlc_test_deliverables_basic_test_planning/meta";
import { meta as meta05 } from "./05_testing_levels_box_approaches/meta";
import { meta as meta06 } from "./06_testing_types_manual_vs_automation/meta";

/**
 * List of all deck metadata loaded eagerly.
 */
export const deckMetas: DeckMeta[] = [meta01, meta02, meta03, meta04, meta05, meta06];

/**
 * Registry of dynamic importers for lazy loading decks.
 */
export const deckRegistry: Record<
  string,
  () => Promise<{ default: Deck }>
> = {
  "01_sqa_foundations_mindset_career": () => import("./01_sqa_foundations_mindset_career/deck"),
  "02_sdlc_models_waterfall_vmodel_iterative": () =>
    import("./02_sdlc_models_waterfall_vmodel_iterative/deck"),
  "03_agile_scrum_qa_role_in_sprints": () => import("./03_agile_scrum_qa_role_in_sprints/deck"),
  "04_stlc_test_deliverables_basic_test_planning": () => import("./04_stlc_test_deliverables_basic_test_planning/deck"),
  "05_testing_levels_box_approaches": () => import("./05_testing_levels_box_approaches/deck"),
  "06_testing_types_manual_vs_automation": () => import("./06_testing_types_manual_vs_automation/deck"),
};

/**
 * Spoken scripts, one per confirmed video. Add a line here when a script is locked.
 */
export const scriptRegistry: Record<
  string,
  () => Promise<{ script: ScriptSlide[] }>
> = {
  "01_sqa_foundations_mindset_career": () => import("./01_sqa_foundations_mindset_career/script"),
  "02_sdlc_models_waterfall_vmodel_iterative": () =>
    import("./02_sdlc_models_waterfall_vmodel_iterative/script"),
  "03_agile_scrum_qa_role_in_sprints": () => import("./03_agile_scrum_qa_role_in_sprints/script"),
  "04_stlc_test_deliverables_basic_test_planning": () => import("./04_stlc_test_deliverables_basic_test_planning/script"),
  "05_testing_levels_box_approaches": () => import("./05_testing_levels_box_approaches/script"),
  "06_testing_types_manual_vs_automation": () => import("./06_testing_types_manual_vs_automation/script"),
};

export async function loadScript(slug: string): Promise<ScriptSlide[] | null> {
  const importer = scriptRegistry[slug];
  return importer ? (await importer()).script : null;
}

/**
 * Find deck meta by slug
 */
export function getDeckMeta(slug: string): DeckMeta | undefined {
  return deckMetas.find((m) => m.slug === slug);
}

/**
 * Load deck data lazily by slug
 */
export async function loadDeck(slug: string): Promise<Deck | null> {
  const importer = deckRegistry[slug];
  if (!importer) return null;
  const module = await importer();
  return module.default;
}
