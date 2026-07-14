export const stages = ["sent", "followup", "potential-customer", "needs-attention", "no-response"] as const;
export const fitSignals = ["sky-garden", "indoor-garden", "office"] as const;

export type Stage = (typeof stages)[number];
export type FitSignal = (typeof fitSignals)[number];

export type Prospect = {
  id: string;
  institution: string;
  contact: string;
  fitSignal: FitSignal;
  stage: Stage;
  nextAction: string;
};

export function isProspect(value: unknown): value is Prospect {
  if (!value || typeof value !== "object") return false;
  const prospect = value as Record<string, unknown>;
  return typeof prospect.id === "string"
    && typeof prospect.institution === "string"
    && typeof prospect.contact === "string"
    && typeof prospect.nextAction === "string"
    && fitSignals.includes(prospect.fitSignal as FitSignal)
    && stages.includes(prospect.stage as Stage);
}

export function validateProspects(values: unknown[]): Prospect[] {
  if (!values.every(isProspect)) throw new Error("Prospect data is invalid");
  return values;
}
