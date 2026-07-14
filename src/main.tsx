import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { getMockProspects } from "./data/mockProspects";
import { type Stage } from "./domain/prospect";

const stages: Array<{ id: Stage; label: string }> = [
  { id: "sent", label: "Sent" },
  { id: "followup", label: "Follow-up" },
  { id: "potential-customer", label: "Potential customer" },
  { id: "needs-attention", label: "Needs attention" },
  { id: "no-response", label: "No response" },
];

const prospects = getMockProspects();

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
