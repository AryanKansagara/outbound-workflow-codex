import { type Prospect, validateProspects } from "../domain/prospect";

const seedProspects: Prospect[] = [
  { id: "uoft", institution: "University of Toronto", contact: "Sustainability team", fitSignal: "sky-garden", stage: "potential-customer", nextAction: "Review reply" },
  { id: "northstar", institution: "Northstar Offices", contact: "Facilities lead", fitSignal: "indoor-garden", stage: "followup", nextAction: "Follow up in 6 days" },
  { id: "civic", institution: "Civic Centre", contact: "Building operations", fitSignal: "office", stage: "sent", nextAction: "Monitor reply" },
];

export function getMockProspects(): Prospect[] {
  return validateProspects(seedProspects).map((prospect) => ({ ...prospect }));
}
