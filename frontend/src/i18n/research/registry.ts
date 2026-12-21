import type { ResearchNamespace } from "./core";
import { researchKitMessages } from "./catalogues/kit";
import { liquidityDepthMessages } from "./catalogues/liquidity-depth";

/**
 * Every research namespace that has been extracted into a catalogue.
 *
 * `slug` is the folder the namespace owns under `components/research` (and,
 * for a workbench, under `app/insights`). The catalogue tests walk this list,
 * so a namespace registered here must be complete in every locale it ships and
 * its components must not contain hard-coded user-facing strings.
 *
 * Import a namespace from its own module in application code; this registry
 * pulls in every catalogue and is meant for tooling and tests.
 */
export const researchNamespaces: ReadonlyArray<{ slug: string; kind: "shared" | "workbench"; namespace: ResearchNamespace }> = [
  { slug: "_kit", kind: "shared", namespace: researchKitMessages },
  { slug: "liquidity-depth", kind: "workbench", namespace: liquidityDepthMessages },
];
