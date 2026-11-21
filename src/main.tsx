import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const models = [
  { name: "Llama 3.2 3B", family: "general", speed: "48.2", memory: "2.1 gb", status: "ready" },
  { name: "Qwen 2.5 Coder", family: "code", speed: "36.7", memory: "4.8 gb", status: "ready" },
  { name: "DeepSeek R1 7B", family: "reasoning", speed: "22.4", memory: "5.6 gb", status: "download" },
];

const tree = String.raw`                          .       
                     .   +   .
                       /\
                  .   /++\   .
                     /++++\
                +   /++++++\   +
                   /++++++++\
              .   /++++++++++\   .
                 /++++++++++++\
                    ||  ||
                 ___||__||___`;

function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [nerdMode, setNerdMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  return <div className="site-shell">
    <nav className="nav" aria-label="Main navigation">
      <a className="brand" href="#top" aria-label="Conifer home"><span className="brand-mark">▲</span> conifer</a>
      <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen(!menuOpen)}>menu: {menuOpen ? "close" : "open"}</button>
      <div className={`nav-links ${menuOpen ? "is-open" : ""}`} id="nav-links"><a href="#engine">engine</a><a href="#models">models</a><a href="#principles">principles</a><button className="theme-button" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? "☼" : "☾"}</button></div>
    </nav>
    <main id="top">
      <section className="hero" aria-labelledby="hero-title"><div className="hero-copy"><p className="label"><span className="status-dot" /> private intelligence: online</p><h1 id="hero-title">Your computer.<br />Now thinking.</h1><p className="lead">A fast, private AI runtime that turns the hardware you already own into a personal supercomputer. No cloud. No tracking. No compromise.</p><div className="actions"><a className="button button-primary" href="#download">download for mac <span>↓</span></a><a className="button" href="#engine">see how it works <span>→</span></a></div><p className="microcopy">macOS 14+ · apple silicon · v0.8.4</p></div>
        <div className="terminal" aria-label="Conifer local model terminal"><div className="terminal-bar"><span>conifer://local</span><span className="terminal-lights">● ● ●</span></div><pre className="tree" aria-hidden="true">{tree}</pre><div className="terminal-log"><p><span>system:</span> apple m3 pro detected</p><p><span>memory:</span> 18 gb unified</p><p><span>model:</span> qwen2.5-coder-7b</p><p className="accent-line"><span>status:</span> ready <i>█</i></p></div></div></section>
      <div className="divider" aria-hidden="true">· + · ✦ · + ·</div>
      <section className="section" id="engine" aria-labelledby="engine-title"><div className="section-heading"><p className="label">01 · the engine</p><h2 id="engine-title">Built for the machine in front of you.</h2><p>Conifer reads your hardware, chooses the right model, and tunes every layer for maximum local performance.</p></div><div className="feature-grid">
        <article className="feature"><span className="feature-index">[01]</span><div className="feature-icon">⌁</div><h3>hardware-native</h3><p>One engine, compiled around your exact CPU, GPU, and available memory.</p><span className="feature-status">acceleration: metal</span></article>
        <article className="feature"><span className="feature-index">[02]</span><div className="feature-icon">◈</div><h3>private by default</h3><p>Your prompts and files never leave your machine. Not even metadata.</p><span className="feature-status">network calls: 0</span></article>
        <article className="feature"><span className="feature-index">[03]</span><div className="feature-icon">↯</div><h3>quietly fast</h3><p>Speculative decoding and a lean memory path keep every token moving.</p><span className="feature-status">first token: 184ms</span></article>
      </div></section>
      <section className="section model-section" id="models" aria-labelledby="models-title"><div className="section-heading compact"><p className="label">02 · model library</p><h2 id="models-title">Pick a mind.</h2><p>Curated open models, profiled for your system.</p></div><div className="scorecard"><div className="scorecard-top"><div><span className="status-dot" /> your system <strong>macbook pro · m3 pro · 18 gb</strong></div><button className={`nerd-toggle ${nerdMode ? "active" : ""}`} type="button" aria-pressed={nerdMode} onClick={() => setNerdMode(!nerdMode)}>nerd+ {nerdMode ? "on" : "off"}</button></div><div className="model-header"><span>model</span><span>type</span><span>speed</span><span>memory</span><span>local</span></div>{models.map(model => <div className="model-row" key={model.name}><strong>{model.name}</strong><span>{model.family}</span><span>{model.speed} t/s</span><span>{model.memory}</span><span className={model.status === "ready" ? "model-ready" : ""}>{model.status === "ready" ? "● ready" : "↓ get"}</span>{nerdMode && <div className="nerd-detail">context: 32k · quant: q4_k_m · backend: metal · thermal profile: balanced</div>}</div>)}<a className="scorecard-footer" href="#download">browse all 42 models <span>→</span></a></div></section>
      <section className="manifesto" id="principles" aria-labelledby="principles-title"><p className="label">03 · what we believe</p><h2 id="principles-title">Intelligence should be personal infrastructure.</h2><div className="beliefs"><p><span>01</span>Private enough for unfinished thoughts.</p><p><span>02</span>Fast enough to disappear into the work.</p><p><span>03</span>Yours enough to run without permission.</p></div></section>
      <section className="download" id="download" aria-labelledby="download-title"><div><p className="label">download · conifer</p><h2 id="download-title">Grow your own.</h2><p>Free while in preview. No account required.</p></div><a className="button button-primary button-large" href="#top">download for mac <span>↓</span><small>universal · 84 mb</small></a></section>
    </main>
    <footer><a className="brand" href="#top"><span className="brand-mark">▲</span> conifer</a><p>local intelligence for everyone.</p><div><a href="#models">github</a><a href="#principles">docs</a><a href="mailto:hello@example.com">contact</a></div><span>© 2026 conifer systems</span></footer>
  </div>;
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
