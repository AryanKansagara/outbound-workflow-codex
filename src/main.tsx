import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

type Stage = "sent" | "followup" | "potential-customer" | "needs-attention" | "no-response";
type FitSignal = "sky-garden" | "indoor-garden" | "office";

type Prospect = {
  id: string;
  institution: string;
  contact: string;
  fitSignal: FitSignal;
  stage: Stage;
  nextAction: string;
};

const stages: Array<{ id: Stage; label: string }> = [
  { id: "sent", label: "Sent" },
  { id: "followup", label: "Follow-up" },
  { id: "potential-customer", label: "Potential customer" },
  { id: "needs-attention", label: "Needs attention" },
  { id: "no-response", label: "No response" },
];

const prospects: Prospect[] = [
  { id: "uoft", institution: "University of Toronto", contact: "Sustainability team", fitSignal: "sky-garden", stage: "potential-customer", nextAction: "Review reply" },
  { id: "northstar", institution: "Northstar Offices", contact: "Facilities lead", fitSignal: "indoor-garden", stage: "followup", nextAction: "Follow up in 6 days" },
  { id: "civic", institution: "Civic Centre", contact: "Building operations", fitSignal: "office", stage: "sent", nextAction: "Monitor reply" },
];

function App() {
  return (
    <main className="shell">
      <header className="header">
        <div>
          <p className="eyebrow">Outbound workflow</p>
          <h1>Prospect pipeline</h1>
          <p className="subtle">A focused view of outreach that needs your attention.</p>
        </div>
        <button type="button" className="button">Add prospect</button>
      </header>
      <section aria-labelledby="pipeline-heading">
        <h2 id="pipeline-heading" className="sr-only">Pipeline stages</h2>
        <div className="pipeline">
          {stages.map((stage) => (
            <section className="stage" key={stage.id} aria-labelledby={`${stage.id}-heading`}>
              <div className="stage-heading">
                <h2 id={`${stage.id}-heading`}>{stage.label}</h2>
                <span className="count">{prospects.filter((prospect) => prospect.stage === stage.id).length}</span>
              </div>
              <div className="cards">
                {prospects.filter((prospect) => prospect.stage === stage.id).map((prospect) => (
                  <article className="card" key={prospect.id}>
                    <h3>{prospect.institution}</h3>
                    <p>{prospect.contact}</p>
                    <span className="signal">{prospect.fitSignal.replace("-", " ")}</span>
                    <p className="next-action">Next: {prospect.nextAction}</p>
                  </article>
                ))}
                {prospects.every((prospect) => prospect.stage !== stage.id) && <p className="empty">No prospects</p>}
              </div>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
