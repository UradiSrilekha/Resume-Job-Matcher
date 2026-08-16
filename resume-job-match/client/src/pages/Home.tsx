/**
 * Career Atelier design: an editorial career-review desk using warm paper, ink navy,
 * cobalt evidence rules, teal confirmations, and sparse coral attention markers.
 */
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FileSearch,
  FileText,
  Lightbulb,
  LockKeyhole,
  RefreshCcw,
  Sparkles,
  Target,
  X,
} from "lucide-react";

type SkillDefinition = {
  label: string;
  aliases: string[];
  category: "Core" | "Tools" | "Collaboration";
};

type Analysis = {
  score: number;
  level: string;
  required: SkillDefinition[];
  matched: SkillDefinition[];
  missing: SkillDefinition[];
  matchedKeywords: string[];
  missingKeywords: string[];
  isEmpty: boolean;
};

const SKILL_LIBRARY: SkillDefinition[] = [
  { label: "Product strategy", aliases: ["product strategy", "product roadmap", "roadmap", "product vision"], category: "Core" },
  { label: "E-commerce", aliases: ["e-commerce", "ecommerce", "online retail", "shopify"], category: "Core" },
  { label: "Customer research", aliases: ["customer research", "user research", "customer insights", "voice of customer"], category: "Core" },
  { label: "Analytics", aliases: ["analytics", "data analysis", "performance analysis", "data-driven"], category: "Core" },
  { label: "Growth", aliases: ["growth", "growth strategy", "acquisition", "retention"], category: "Core" },
  { label: "Experimentation", aliases: ["a/b testing", "ab testing", "experimentation", "multivariate testing"], category: "Core" },
  { label: "Conversion rate optimization", aliases: ["conversion rate optimization", "cro", "conversion optimization"], category: "Core" },
  { label: "Lifecycle marketing", aliases: ["lifecycle marketing", "email marketing", "crm", "customer lifecycle"], category: "Core" },
  { label: "Stakeholder management", aliases: ["stakeholder management", "stakeholders", "executive communication", "leadership"], category: "Collaboration" },
  { label: "Cross-functional leadership", aliases: ["cross-functional", "cross functional", "collaboration", "cross-functional teams"], category: "Collaboration" },
  { label: "Project management", aliases: ["project management", "agile", "scrum", "sprint planning"], category: "Collaboration" },
  { label: "SQL", aliases: ["sql", "postgresql", "mysql", "bigquery"], category: "Tools" },
  { label: "Google Analytics", aliases: ["google analytics", "ga4"], category: "Tools" },
  { label: "Tableau", aliases: ["tableau"], category: "Tools" },
  { label: "Power BI", aliases: ["power bi", "powerbi"], category: "Tools" },
  { label: "Looker", aliases: ["looker", "looker studio"], category: "Tools" },
  { label: "Figma", aliases: ["figma"], category: "Tools" },
  { label: "Jira", aliases: ["jira", "confluence"], category: "Tools" },
  { label: "Python", aliases: ["python", "pandas"], category: "Tools" },
  { label: "Excel", aliases: ["excel", "spreadsheets", "google sheets"], category: "Tools" },
];

const STOP_WORDS = new Set([
  "about", "across", "after", "along", "also", "and", "are", "as", "at", "be", "by", "can", "company", "create", "customer", "customers", "day", "do", "for", "from", "have", "help", "high", "in", "into", "is", "job", "join", "key", "looking", "make", "more", "new", "of", "on", "our", "role", "skills", "team", "that", "the", "their", "this", "to", "will", "with", "work", "working", "you", "your", "years", "experience", "ability", "strong", "including", "through", "using", "build", "support", "drive", "success", "business", "product", "candidate", "lead", "deliver",
]);

const DEFAULT_RESUME = `Maya Patel
E-commerce Growth Manager

Growth-focused e-commerce manager with 6 years of experience improving customer acquisition, retention, and conversion for DTC brands.

Highlights
• Led cross-functional launches with design, engineering, merchandising, and operations teams.
• Built weekly Google Analytics and Excel reporting to monitor conversion, AOV, retention, and campaign performance.
• Planned customer research and translated insights into landing page improvements and lifecycle marketing briefs.
• Partnered with CRM specialists on email testing and customer segmentation.
• Managed project timelines, stakeholder updates, and sprint planning for a Shopify storefront relaunch.

Tools: Google Analytics, Excel, Shopify, Jira, Figma, Google Sheets`;

const DEFAULT_JOB = `Growth Product Manager — Commerce

We are looking for a data-informed Growth Product Manager to own our e-commerce customer journey. You will shape product strategy, prioritize a roadmap, and lead cross-functional teams to improve acquisition, activation, conversion, and retention.

What you will bring
• Experience with e-commerce and conversion rate optimization (CRO).
• Comfortable using SQL, Google Analytics (GA4), and Tableau to investigate customer behavior and quantify impact.
• A strong experimentation practice, including A/B testing and clear measurement plans.
• Excellent stakeholder management, customer research, and communication skills.
• Experience with lifecycle marketing and agile product delivery.`;

function normalize(value: string) {
  return value.toLowerCase().replace(/[–—]/g, "-").replace(/\s+/g, " ").trim();
}

function includesAlias(text: string, aliases: string[]) {
  return aliases.some((alias) => normalize(text).includes(alias));
}

function extractKeywords(text: string) {
  const words = normalize(text)
    .replace(/[^a-z0-9+#/ ]/g, " ")
    .split(" ")
    .filter((word) => word.length > 3 && !STOP_WORDS.has(word));

  const counts = new Map<string, number>();
  words.forEach((word) => counts.set(word, (counts.get(word) ?? 0) + 1));
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([word]) => word)
    .slice(0, 12);
}

function analyseText(resume: string, job: string): Analysis {
  if (!resume.trim() || !job.trim()) {
    return { score: 0, level: "Ready when you are", required: [], matched: [], missing: [], matchedKeywords: [], missingKeywords: [], isEmpty: true };
  }

  const required = SKILL_LIBRARY.filter((skill) => includesAlias(job, skill.aliases));
  const matched = required.filter((skill) => includesAlias(resume, skill.aliases));
  const missing = required.filter((skill) => !includesAlias(resume, skill.aliases));
  const jobKeywords = extractKeywords(job).filter((keyword) => !required.some((skill) => skill.aliases.includes(keyword)));
  const matchedKeywords = jobKeywords.filter((keyword) => normalize(resume).includes(keyword));
  const missingKeywords = jobKeywords.filter((keyword) => !normalize(resume).includes(keyword));
  const skillScore = required.length ? (matched.length / required.length) * 100 : 0;
  const keywordScore = jobKeywords.length ? (matchedKeywords.length / jobKeywords.length) * 100 : skillScore;
  const score = Math.round(Math.min(100, skillScore * 0.76 + keywordScore * 0.24));
  const level = score >= 80 ? "Strong alignment" : score >= 60 ? "Promising foundation" : score >= 40 ? "Room to tailor" : "Early signal";

  return { score, level, required, matched, missing, matchedKeywords, missingKeywords, isEmpty: false };
}

function SkillPill({ label, tone = "matched" }: { label: string; tone?: "matched" | "missing" | "neutral" }) {
  return <span className={`skill-pill skill-pill--${tone}`}>{tone === "matched" ? <Check size={13} strokeWidth={2.5} /> : tone === "missing" ? <span className="pill-dot" /> : null}{label}</span>;
}

export default function Home() {
  const [resume, setResume] = useState(DEFAULT_RESUME);
  const [job, setJob] = useState(DEFAULT_JOB);
  const [analysis, setAnalysis] = useState<Analysis>(() => analyseText(DEFAULT_RESUME, DEFAULT_JOB));
  const [lastAction, setLastAction] = useState("Sample comparison loaded");

  const stats = useMemo(() => ({
    matched: analysis.matched.length + analysis.matchedKeywords.length,
    missing: analysis.missing.length + analysis.missingKeywords.length,
  }), [analysis]);

  const runAnalysis = () => {
    setAnalysis(analyseText(resume, job));
    setLastAction("Comparison updated just now");
  };

  const loadSample = () => {
    setResume(DEFAULT_RESUME);
    setJob(DEFAULT_JOB);
    setAnalysis(analyseText(DEFAULT_RESUME, DEFAULT_JOB));
    setLastAction("E-commerce growth sample loaded");
  };

  const clearInputs = () => {
    setResume("");
    setJob("");
    setAnalysis(analyseText("", ""));
    setLastAction("Desk cleared — paste your documents to begin");
  };

  return (
    <div className="atelier-shell">
      <aside className="brand-rail" aria-label="ResumeMatch navigation">
        <a className="brand-lockup" href="#top" aria-label="ResumeMatch home">
          <img src="/manus-storage/resumematch-logo_f4dbdc38.png" alt="" className="brand-mark" />
          <span><b>RESUME</b><strong>MATCH</strong></span>
        </a>
        <div className="rail-stepper" aria-label="Review workflow">
          <div className="rail-step rail-step--active"><span>01</span><b>Compare</b></div>
          <div className="rail-step"><span>02</span><b>Review gaps</b></div>
          <div className="rail-step"><span>03</span><b>Refine</b></div>
        </div>
        <div className="rail-footer">
          <div className="rail-note"><LockKeyhole size={15} /><span>Your text stays in this browser.</span></div>
          <span className="folio">RM / 01</span>
        </div>
      </aside>

      <main id="top" className="main-canvas">
        <header className="topline">
          <div className="status-line"><span className="status-dot" /> <span>{lastAction}</span></div>
          <div className="top-actions">
            <button className="text-button" onClick={loadSample}><Sparkles size={15} /> Load sample</button>
            <button className="text-button" onClick={clearInputs}><RefreshCcw size={15} /> Clear desk</button>
          </div>
        </header>

        <section className="hero-spread" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Career-fit review desk</div>
            <h1 id="hero-title">See the evidence.<br /><em>Close the gaps.</em></h1>
            <p>Match your résumé to any job description and turn the requirements into a practical, ready-to-edit checklist.</p>
            <div className="hero-meta"><span>Local comparison</span><i /> <span>No account required</span></div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <img src="/manus-storage/resumematch-hero_2359e67f.jpg" alt="" />
            <div className="visual-stamp"><span>Evidence-led</span><strong>Match review</strong></div>
          </div>
        </section>

        <section className="desk-section" data-folio="MATCHING DESK / A–B" aria-labelledby="desk-title">
          <div className="section-kicker"><span>01</span><div><p>Build your brief</p><h2 id="desk-title">Place both documents on the desk.</h2></div></div>
          <div className="document-grid">
            <article className="document-card document-card--resume">
              <div className="document-card__header">
                <div className="document-icon"><FileText size={20} /></div>
                <div><p>Source document</p><h3>Your résumé</h3></div>
                <span className="doc-index">A</span>
              </div>
              <label className="sr-only" htmlFor="resume">Paste your résumé</label>
              <textarea id="resume" value={resume} onChange={(event) => setResume(event.target.value)} placeholder="Paste your résumé here…" />
              <div className="document-card__footer"><span>{resume.trim() ? `${resume.trim().split(/\s+/).length} words` : "Awaiting text"}</span><span>Text only</span></div>
            </article>
            <article className="document-card document-card--job">
              <div className="document-card__header">
                <div className="document-icon"><ClipboardList size={20} /></div>
                <div><p>Reference document</p><h3>Job description</h3></div>
                <span className="doc-index">B</span>
              </div>
              <label className="sr-only" htmlFor="job">Paste the job description</label>
              <textarea id="job" value={job} onChange={(event) => setJob(event.target.value)} placeholder="Paste the role description here…" />
              <div className="document-card__footer"><span>{job.trim() ? `${job.trim().split(/\s+/).length} words` : "Awaiting text"}</span><span>Text only</span></div>
            </article>
          </div>
          <div className="compare-row">
            <p><Lightbulb size={16} /> The review considers recognised role skills plus meaningful job-description terms.</p>
            <button className="compare-button" onClick={runAnalysis}>Compare documents <ArrowRight size={18} /></button>
          </div>
        </section>

        <section className="report-section" data-folio="EVIDENCE REGISTER / 02" aria-labelledby="report-title" aria-live="polite">
          <div className="section-kicker"><span>02</span><div><p>Read the signal</p><h2 id="report-title">Your alignment report.</h2></div></div>
          {analysis.isEmpty ? (
            <div className="empty-report">
              <div><FileSearch size={32} /></div><h3>Two documents, one clear next move.</h3><p>Paste a résumé and a job description, then run your comparison to surface the most useful evidence.</p>
            </div>
          ) : (
            <div className="report-layout">
              <article className="score-card">
                <div className="score-card__top"><span>Overall fit</span><Target size={18} /></div>
                <div className="score-ring" style={{ "--score": `${analysis.score * 3.6}deg` } as React.CSSProperties}>
                  <div className="score-ring__inner"><strong>{analysis.score}</strong><span>% match</span></div>
                </div>
                <div className="score-summary"><h3>{analysis.level}</h3><p>{analysis.score >= 70 ? "Your résumé already reflects much of the language this role values." : "Use the missing signals as prompts for a more targeted next draft."}</p></div>
                <div className="score-legend"><span><i className="legend-dot legend-dot--teal" />{stats.matched} signals found</span><span><i className="legend-dot legend-dot--coral" />{stats.missing} to consider</span></div>
              </article>

              <div className="finding-column">
                <article className="finding-card finding-card--matched">
                  <div className="finding-card__header"><div><p>Aligned evidence</p><h3><CheckCircle2 size={19} /> Present in your résumé</h3></div><span>{analysis.matched.length}</span></div>
                  {analysis.matched.length ? <div className="skill-list">{analysis.matched.map((skill) => <SkillPill key={skill.label} label={skill.label} />)}</div> : <p className="finding-empty">No recognised core skills appeared in both documents yet.</p>}
                  {analysis.matchedKeywords.length > 0 && <div className="keyword-line"><b>Job terms you already use:</b> {analysis.matchedKeywords.slice(0, 5).join(" · ")}</div>}
                </article>
                <article className="finding-card finding-card--missing">
                  <div className="finding-card__header"><div><p>Revision prompts</p><h3><span className="coral-mark">×</span> Missing from your résumé</h3></div><span>{analysis.missing.length}</span></div>
                  {analysis.missing.length ? <div className="skill-list">{analysis.missing.map((skill) => <SkillPill key={skill.label} label={skill.label} tone="missing" />)}</div> : <p className="finding-empty">No major skill gaps detected in this comparison.</p>}
                  {analysis.missingKeywords.length > 0 && <div className="keyword-line"><b>Consider reflecting:</b> {analysis.missingKeywords.slice(0, 5).join(" · ")}</div>}
                </article>
              </div>

              <aside className="signal-note">
                <div className="signal-note__image"><img src="/manus-storage/resumematch-skill-map_76093ddb.png" alt="Abstract map of connected job skills" /></div>
                <div className="signal-note__content"><span className="eyebrow"><span /> Reading the report</span><h3>Tailor truthfully.</h3><p>Add terms only where your experience demonstrates them. The strongest revision connects a requirement to a real outcome.</p><button className="quiet-link" onClick={() => document.getElementById("desk-title")?.scrollIntoView({ behavior: "smooth" })}>Review documents <ChevronDown size={15} /></button></div>
              </aside>
            </div>
          )}
        </section>

        <section className="method-section" data-folio="REVISION METHOD / 03" aria-labelledby="method-title">
          <div className="method-image"><img src="/manus-storage/resumematch-workflow_8d1074df.jpg" alt="Abstract editorial representation of résumé, job brief, and match report" /></div>
          <div className="method-copy"><div className="eyebrow"><span /> A clear next revision</div><h2 id="method-title">From job brief to<br /><em>better résumé signal.</em></h2><p>Start with the missing skills. If they genuinely describe work you have done, surface the proof in your headline, achievements, and tools. If not, use them to choose the right learning or portfolio step.</p><div className="method-points"><span><b>01</b> Identify the evidence</span><span><b>02</b> Add real outcomes</span><span><b>03</b> Re-run the comparison</span></div></div>
        </section>

        <footer className="page-footer"><span>RESUMEMATCH / CAREER ATELIER</span><span>Compare thoughtfully. Represent yourself accurately.</span></footer>
      </main>
    </div>
  );
}
