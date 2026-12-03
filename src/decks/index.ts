import type { Deck, DeckMeta } from "~/lib/types";
import type { ScriptSlide } from "~/lib/script";
import { meta as meta01 } from "./01_sqa_foundations_mindset_career/meta";
import { meta as meta02 } from "./02_sdlc_models_waterfall_vmodel_iterative/meta";
import { meta as meta03 } from "./03_agile_scrum_qa_role_in_sprints/meta";
import { meta as meta04 } from "./04_stlc_test_deliverables_basic_test_planning/meta";
import { meta as meta05 } from "./05_testing_levels_box_approaches/meta";
import { meta as meta06 } from "./06_testing_types_manual_vs_automation/meta";
import { meta as meta07 } from "./07_requirements_analysis_user_stories/meta";
import { meta as meta08 } from "./08_test_scenario_identification/meta";
import { meta as meta09 } from "./09_writing_test_cases_template_priority_traceability/meta";
import { meta as meta10 } from "./10_equivalence_partitioning_boundary_value_analysis/meta";
import { meta as meta11 } from "./11_decision_table_state_transition_testing/meta";
import { meta as meta12 } from "./12_ai_assisted_test_case_generation_human_verification/meta";

/**
 * List of all deck metadata loaded eagerly.
 */
export const deckMetas: DeckMeta[] = [meta01, meta02, meta03, meta04, meta05, meta06, meta07, meta08, meta09, meta10, meta11, meta12];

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
  "07_requirements_analysis_user_stories": () => import("./07_requirements_analysis_user_stories/deck"),
  "08_test_scenario_identification": () => import("./08_test_scenario_identification/deck"),
  "09_writing_test_cases_template_priority_traceability": () =>
    import("./09_writing_test_cases_template_priority_traceability/deck"),
  "10_equivalence_partitioning_boundary_value_analysis": () =>
    import("./10_equivalence_partitioning_boundary_value_analysis/deck"),
  "11_decision_table_state_transition_testing": () =>
    import("./11_decision_table_state_transition_testing/deck"),
  "12_ai_assisted_test_case_generation_human_verification": () =>
    import("./12_ai_assisted_test_case_generation_human_verification/deck"),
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
  "07_requirements_analysis_user_stories": () => import("./07_requirements_analysis_user_stories/script"),
  "08_test_scenario_identification": () => import("./08_test_scenario_identification/script"),
  "09_writing_test_cases_template_priority_traceability": () =>
    import("./09_writing_test_cases_template_priority_traceability/script"),
  "10_equivalence_partitioning_boundary_value_analysis": () =>
    import("./10_equivalence_partitioning_boundary_value_analysis/script"),
  "11_decision_table_state_transition_testing": () =>
    import("./11_decision_table_state_transition_testing/script"),
  "12_ai_assisted_test_case_generation_human_verification": () =>
    import("./12_ai_assisted_test_case_generation_human_verification/script"),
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
  return importer ? (await importer()).default : null;
}
