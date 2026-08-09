const pptxgen = require("pptxgenjs");

const NAVY = "1E2761";
const ICE = "CADCFC";
const WHITE = "FFFFFF";
const INK = "1B1B1B";
const MUTED = "6B6F76";
const RISK = "C0392B";
const AMBER = "D98E00";
const GREEN = "1B7A43";
const CARD = "F4F6FB";

let pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
const W = 13.33, H = 7.5;

function addFooter(slide, pageNum) {
  slide.addText("Workforce Skill Gap & Readiness Analytics  |  Capstone Project", {
    x: 0.5, y: H - 0.4, w: 8, h: 0.3, fontSize: 9, color: MUTED, fontFace: "Calibri"
  });
  slide.addText(String(pageNum), {
    x: W - 1, y: H - 0.4, w: 0.5, h: 0.3, fontSize: 9, color: MUTED, align: "right", fontFace: "Calibri"
  });
}
function iconCircle(slide, x, y, size, letter, bg, fg) {
  slide.addShape("ellipse", { x, y, w: size, h: size, fill: { color: bg }, line: { type: "none" } });
  slide.addText(letter, {
    x, y, w: size, h: size, align: "center", valign: "middle",
    fontSize: size * 22, bold: true, color: fg, fontFace: "Calibri"
  });
}

// =========================================================
// SLIDE 1 — TITLE
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: NAVY };
  s.addText("CAPSTONE PROJECT", { x: 0.9, y: 2.55, w: 10, h: 0.5, fontSize: 16, color: ICE, bold: true, charSpacing: 3, fontFace: "Calibri" });
  s.addText("Workforce Skill Gap &\nReadiness Analytics", {
    x: 0.9, y: 3.0, w: 10.5, h: 2.1, fontSize: 40, color: WHITE, bold: true, fontFace: "Cambria", lineSpacing: 46
  });
  s.addText("A data-driven diagnostic and reskilling strategy for HR leadership", {
    x: 0.9, y: 5.05, w: 9.5, h: 0.5, fontSize: 15, color: ICE, italic: true, fontFace: "Calibri"
  });
  s.addText("Presented by: Team Name  |  5-member team", { x: 0.9, y: 6.7, w: 8, h: 0.3, fontSize: 11, color: ICE, fontFace: "Calibri" });
  s.addNotes("PRESENTER 1: Welcome the audience. Introduce the project title and the one-line framing: this is about closing skill gaps before they become project delivery risk. Set the tone -- this is a business problem, not a tools demo.");
}

// =========================================================
// SLIDE 2 — TEAM & AGENDA
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText("Team & agenda", { x: 0.6, y: 0.45, w: 10, h: 0.6, fontSize: 30, bold: true, color: INK, fontFace: "Cambria" });

  s.addText("Team", { x: 0.6, y: 1.3, w: 4, h: 0.4, fontSize: 15, bold: true, color: NAVY, fontFace: "Cambria" });
  const team = [
    "Presenter 1 -- Problem, objectives",
    "Presenter 2 -- Approach, tools, features",
    "Presenter 3 -- Architecture, data, EDA",
    "Presenter 4 -- Visualization, insights",
    "Presenter 5 -- Challenges, demo, conclusion",
  ];
  team.forEach((t, i) => {
    iconCircle(s, 0.6, 1.85 + i * 0.72, 0.4, String(i + 1), NAVY, WHITE);
    s.addText(t, { x: 1.15, y: 1.85 + i * 0.72, w: 4.6, h: 0.4, valign: "middle", fontSize: 12.5, color: INK, fontFace: "Calibri" });
  });

  s.addShape("roundRect", { x: 6.1, y: 1.3, w: 6.6, h: 5.35, rectRadius: 0.08, fill: { color: CARD }, line: { type: "none" } });
  s.addText("Agenda", { x: 6.4, y: 1.55, w: 4, h: 0.4, fontSize: 15, bold: true, color: NAVY, fontFace: "Cambria" });
  const agenda = ["Problem, objectives & approach", "Tools, features & architecture", "Dataset, EDA & preprocessing",
    "Visualizations & key insights", "Recommendations & business impact", "Challenges, live demo & future scope"];
  s.addText(agenda.map(t => ({ text: t, options: { bullet: true, breakLine: true } })),
    { x: 6.4, y: 2.05, w: 6.0, h: 4.4, fontSize: 13, color: INK, fontFace: "Calibri", paraSpaceAfter: 10, lineSpacing: 17 });
  addFooter(s, 2);
  s.addNotes("PRESENTER 1: Quickly introduce each teammate and what they'll cover -- keeps transitions smooth later so no one says 'my part is done, next person.' Preview the agenda in one breath.");
}

// =========================================================
// SLIDE 3 — PROBLEM STATEMENT
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText("Problem statement", { x: 0.6, y: 0.45, w: 10, h: 0.6, fontSize: 30, bold: true, color: INK, fontFace: "Cambria" });

  s.addShape("roundRect", { x: 0.6, y: 1.35, w: 7.0, h: 4.9, rectRadius: 0.08, fill: { color: CARD }, line: { type: "none" } });
  s.addText("The organization needs to prepare its workforce for future projects, but currently lacks visibility into:",
    { x: 0.95, y: 1.6, w: 6.3, h: 0.7, fontSize: 13.5, color: INK, fontFace: "Calibri", bold: true });
  const need = [
    "Which employees are ready for upcoming project demands",
    "Where current skills fall short of role requirements",
    "Which departments carry the highest capability risk",
    "Whether training investment is actually closing gaps",
  ];
  s.addText(need.map(t => ({ text: t, options: { bullet: true, breakLine: true } })),
    { x: 0.95, y: 2.35, w: 6.3, h: 3.6, fontSize: 13.5, color: INK, fontFace: "Calibri", paraSpaceAfter: 10, lineSpacing: 20 });

  s.addShape("roundRect", { x: 7.9, y: 1.35, w: 4.85, h: 4.9, rectRadius: 0.08, fill: { color: NAVY }, line: { type: "none" } });
  s.addText("Why it matters", { x: 8.2, y: 1.6, w: 4.2, h: 0.4, fontSize: 14, bold: true, color: ICE, fontFace: "Cambria" });
  s.addText("Unaddressed skill gaps mean project delays, over-reliance on external hiring, and burnout in overstretched teams. Fixing this is cheaper than replacing it.",
    { x: 8.2, y: 2.1, w: 4.3, h: 1.6, fontSize: 12.5, color: WHITE, fontFace: "Calibri", lineSpacing: 17 });
  s.addText("2,845", { x: 8.2, y: 4.0, w: 4.3, h: 0.7, fontSize: 32, bold: true, color: WHITE, fontFace: "Cambria" });
  s.addText("employees analyzed across 6 departments", { x: 8.2, y: 4.7, w: 4.3, h: 0.6, fontSize: 12, color: ICE, fontFace: "Calibri" });
  addFooter(s, 3);
  s.addNotes("PRESENTER 1: This is the business problem -- do NOT open with 'we used Python.' Frame it as: leadership can't currently see who is ready for what. Emphasize the cost of not solving it -- delays, hiring costs, burnout.");
}

// =========================================================
// SLIDE 4 — OBJECTIVES
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText("Objectives", { x: 0.6, y: 0.45, w: 10, h: 0.6, fontSize: 30, bold: true, color: INK, fontFace: "Cambria" });
  s.addText("What this project set out to deliver", { x: 0.6, y: 1.1, w: 10, h: 0.4, fontSize: 13.5, color: MUTED, italic: true, fontFace: "Calibri" });

  const objs = [
    { t: "Diagnose the gap", d: "Identify current skill gaps across the workforce using existing HR records" },
    { t: "Standardize KPIs", d: "Build a Skill-Readiness Score, Capability Gap Index, and Reskilling Priority tier" },
    { t: "Find the drivers", d: "Quantify what actually moves performance and gap risk -- statistically, not by guessing" },
    { t: "Segment the risk", d: "Cluster the workforce into risk segments for targeted action" },
    { t: "Operationalize it", d: "Deliver a live manager dashboard, not a one-time static report" },
    { t: "Recommend action", d: "Turn every insight into a concrete, prioritized HR recommendation" },
  ];
  const cw = 3.85, gap = 0.25, x0 = 0.6, y0 = 1.85;
  objs.forEach((o, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = x0 + col * (cw + gap);
    const y = y0 + row * 2.4;
    s.addShape("roundRect", { x, y, w: cw, h: 2.2, rectRadius: 0.08, fill: { color: CARD }, line: { type: "none" } });
    iconCircle(s, x + 0.25, y + 0.25, 0.55, String(i + 1), NAVY, WHITE);
    s.addText(o.t, { x: x + 0.25, y: y + 0.95, w: cw - 0.5, h: 0.4, fontSize: 13.5, bold: true, color: NAVY, fontFace: "Calibri" });
    s.addText(o.d, { x: x + 0.25, y: y + 1.35, w: cw - 0.5, h: 0.8, fontSize: 11, color: INK, fontFace: "Calibri", lineSpacing: 14 });
  });
  addFooter(s, 4);
  s.addNotes("PRESENTER 1: Six objectives, but really one goal: turn invisible skill gaps into a visible, prioritized action plan. Hand off to Presenter 2 for how we approached it.");
}

// =========================================================
// SLIDE 5 — SOLUTION OVERVIEW (HIGH-LEVEL APPROACH)
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText("Solution overview", { x: 0.6, y: 0.45, w: 10, h: 0.6, fontSize: 30, bold: true, color: INK, fontFace: "Cambria" });
  s.addText("A five-phase approach, from raw HR data to an actionable reskilling plan",
    { x: 0.6, y: 1.1, w: 10, h: 0.4, fontSize: 13.5, color: MUTED, italic: true, fontFace: "Calibri" });

  const phases = [
    { n: "1", t: "Clean & standardize", d: "De-dupe records, fix broken fields, standardize categories" },
    { n: "2", t: "Skill taxonomy", d: "Map roles to required skills; link training to skills gained" },
    { n: "3", t: "KPI construction", d: "Skill-readiness score, capability gap index, priority tiers" },
    { n: "4", t: "Statistical drivers", d: "Regression: what actually moves performance & gap risk" },
    { n: "5", t: "ML segmentation", d: "Cluster workforce into risk segments; predict gap risk" },
  ];
  const pw = 2.25, pgap = 0.15, px0 = 0.6, py = 2.1;
  phases.forEach((p, i) => {
    const x = px0 + i * (pw + pgap);
    iconCircle(s, x + pw / 2 - 0.35, py, 0.7, p.n, NAVY, WHITE);
    s.addText(p.t, { x: x, y: py + 0.9, w: pw, h: 0.6, align: "center", fontSize: 13.5, bold: true, color: NAVY, fontFace: "Calibri" });
    s.addText(p.d, { x: x + 0.05, y: py + 1.5, w: pw - 0.1, h: 1.3, align: "center", fontSize: 10.5, color: MUTED, fontFace: "Calibri", lineSpacing: 13 });
    if (i < phases.length - 1) {
      s.addText("\u203A", { x: x + pw - 0.05, y: py + 0.12, w: 0.3, h: 0.5, fontSize: 22, bold: true, color: ICE, fontFace: "Calibri" });
    }
  });

  s.addShape("roundRect", { x: 0.6, y: 5.55, w: 12.1, h: 0.9, rectRadius: 0.08, fill: { color: CARD }, line: { type: "none" } });
  s.addText("Output: an interactive dashboard for managers, plus a prioritized reskilling and cross-skilling plan.",
    { x: 0.9, y: 5.55, w: 11.5, h: 0.9, valign: "middle", fontSize: 13.5, italic: true, color: NAVY, fontFace: "Calibri", bold: true });
  addFooter(s, 5);
  s.addNotes("PRESENTER 2: Walk through the five phases at a high level -- this is the roadmap for the rest of the talk. Don't go deep on code here, just the logic: clean, define skills, measure, explain, segment.");
}

// =========================================================
// SLIDE 6 — TOOL STACK
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText("Tool stack", { x: 0.6, y: 0.45, w: 10, h: 0.6, fontSize: 30, bold: true, color: INK, fontFace: "Cambria" });
  s.addText("Chosen for the job, not for the resume", { x: 0.6, y: 1.1, w: 10, h: 0.4, fontSize: 13.5, color: MUTED, italic: true, fontFace: "Calibri" });

  const tools = [
    { t: "Python", i: "Py", d: "Core language for the full pipeline" },
    { t: "Pandas / NumPy", i: "Pd", d: "Data cleaning, taxonomy, KPI engineering" },
    { t: "statsmodels", i: "sm", d: "OLS & logistic regression for driver analysis" },
    { t: "scikit-learn", i: "skl", d: "KMeans clustering, Random Forest classifier" },
    { t: "Streamlit + Plotly", i: "St", d: "Interactive manager-facing dashboard" },
    { t: "Git / GitHub", i: "Git", d: "Version control and team collaboration" },
  ];
  const cw = 3.85, gap = 0.25, x0 = 0.6, y0 = 1.9;
  tools.forEach((tl, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = x0 + col * (cw + gap);
    const y = y0 + row * 2.35;
    s.addShape("roundRect", { x, y, w: cw, h: 2.05, rectRadius: 0.08, fill: { color: CARD }, line: { type: "none" } });
    iconCircle(s, x + 0.3, y + 0.3, 0.6, tl.i, NAVY, WHITE);
    s.addText(tl.t, { x: x + 1.1, y: y + 0.3, w: cw - 1.3, h: 0.6, valign: "middle", fontSize: 13.5, bold: true, color: NAVY, fontFace: "Calibri" });
    s.addText(tl.d, { x: x + 0.3, y: y + 1.15, w: cw - 0.6, h: 0.8, fontSize: 11, color: INK, fontFace: "Calibri", lineSpacing: 14 });
  });
  addFooter(s, 6);
  s.addNotes("PRESENTER 2: Briefly justify each tool by what it did for us, not that it's popular -- e.g. statsmodels because we needed interpretable coefficients, not just predictions.");
}

// =========================================================
// SLIDE 7 — FEATURES
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText("Features", { x: 0.6, y: 0.45, w: 10, h: 0.6, fontSize: 30, bold: true, color: INK, fontFace: "Cambria" });
  s.addText("What the final solution actually delivers", { x: 0.6, y: 1.1, w: 10, h: 0.4, fontSize: 13.5, color: MUTED, italic: true, fontFace: "Calibri" });

  const feats = [
    "Standardized skill taxonomy mapping every role to its required skills",
    "Three core KPIs: Skill-Readiness Score, Capability Gap Index, Reskilling Priority tier",
    "Regression-based driver analysis -- what statistically moves performance and gap risk",
    "ML workforce segmentation (KMeans) and gap-risk classification (Random Forest)",
    "Interactive Streamlit dashboard -- filter by department, risk segment, priority",
    "Auto-generated, stakeholder-ready reporting deck",
  ];
  s.addShape("roundRect", { x: 0.6, y: 1.85, w: 12.1, h: 4.9, rectRadius: 0.08, fill: { color: CARD }, line: { type: "none" } });
  feats.forEach((f, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 1.0 + col * 5.9;
    const y = 2.2 + row * 1.4;
    iconCircle(s, x, y, 0.45, "\u2713", GREEN, WHITE);
    s.addText(f, { x: x + 0.65, y: y - 0.1, w: 4.9, h: 1.1, valign: "middle", fontSize: 12.5, color: INK, fontFace: "Calibri", lineSpacing: 15 });
  });
  addFooter(s, 7);
  s.addNotes("PRESENTER 2: These six features are the tangible deliverable -- not just a report, a working system. Hand off to Presenter 3 for how it's architected end to end.");
}

// =========================================================
// SLIDE 8 — WORKFLOW / SYSTEM ARCHITECTURE
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText("Workflow & system architecture", { x: 0.6, y: 0.45, w: 11, h: 0.6, fontSize: 28, bold: true, color: INK, fontFace: "Cambria" });
  s.addText("How data moves from raw records to a live decision tool", { x: 0.6, y: 1.1, w: 10, h: 0.4, fontSize: 13.5, color: MUTED, italic: true, fontFace: "Calibri" });

  const stages = ["Raw HR\nCSV", "Cleaning\nScript", "Skill\nTaxonomy", "KPI\nEngine", "Stats &\nML Models"];
  const bw = 2.05, bh = 1.15, bgap = 0.28, bx0 = 0.6, by = 2.3;
  stages.forEach((st, i) => {
    const x = bx0 + i * (bw + bgap);
    s.addShape("roundRect", { x, y: by, w: bw, h: bh, rectRadius: 0.08, fill: { color: i === 0 ? CARD : NAVY }, line: { type: "none" } });
    s.addText(st, { x, y: by, w: bw, h: bh, align: "center", valign: "middle", fontSize: 12.5, bold: true, color: i === 0 ? NAVY : WHITE, fontFace: "Calibri", lineSpacing: 15 });
    if (i < stages.length - 1) {
      s.addText("\u203A", { x: x + bw + 0.02, y: by + 0.25, w: 0.24, h: 0.6, fontSize: 22, bold: true, color: MUTED, fontFace: "Calibri" });
    }
  });

  // arrow down to outputs
  s.addText("\u203A", { x: 6.3, y: by + bh + 0.05, w: 0.5, h: 0.4, fontSize: 20, bold: true, color: MUTED, fontFace: "Calibri", rotate: 90 });

  const outputs = [
    { t: "Streamlit Dashboard", d: "Live, filterable, manager-facing" },
    { t: "Capstone Deck", d: "Auto-generated with pptxgenjs" },
  ];
  const ow = 3.4, ox0 = 4.3, oy = 4.35;
  outputs.forEach((o, i) => {
    const x = ox0 + i * (ow + 0.4);
    s.addShape("roundRect", { x, y: oy, w: ow, h: 1.5, rectRadius: 0.08, fill: { color: CARD }, line: { type: "none" } });
    s.addText(o.t, { x: x + 0.25, y: oy + 0.2, w: ow - 0.5, h: 0.5, fontSize: 14, bold: true, color: NAVY, fontFace: "Calibri" });
    s.addText(o.d, { x: x + 0.25, y: oy + 0.75, w: ow - 0.5, h: 0.6, fontSize: 11.5, color: INK, fontFace: "Calibri" });
  });

  s.addText("Outputs", { x: 0.6, y: oy + 0.05, w: 3.4, h: 1.4, fontSize: 13, bold: true, color: MUTED, fontFace: "Calibri", valign: "middle" });
  addFooter(s, 8);
  s.addNotes("PRESENTER 3: Trace the pipeline left to right -- every arrow is a script we wrote. Emphasize this is reproducible: rerun the same scripts on next quarter's data and both outputs refresh automatically.");
}

// SLIDE 9 — DATASET OVERVIEW & PREPROCESSING
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText("Dataset overview & preprocessing", { x: 0.6, y: 0.45, w: 11, h: 0.6, fontSize: 28, bold: true, color: INK, fontFace: "Cambria" });
  s.addText("2,845 employee records cleaned and validated before any analysis", { x: 0.6, y: 1.1, w: 10, h: 0.4, fontSize: 13.5, color: MUTED, italic: true, fontFace: "Calibri" });

  const stats = [
    { v: "2,845", l: "employee records", c: NAVY },
    { v: "0", l: "duplicate IDs found", c: GREEN },
    { v: "51", l: "structured fields", c: NAVY },
    { v: "1", l: "broken derived field rebuilt", c: AMBER },
  ];
  const cw = 2.8, gap = 0.28, startX = 0.6, y = 1.85;
  stats.forEach((c, i) => {
    const x = startX + i * (cw + gap);
    s.addShape("roundRect", { x, y, w: cw, h: 1.5, rectRadius: 0.08, fill: { color: CARD }, line: { type: "none" } });
    s.addText(c.v, { x, y: y + 0.15, w: cw, h: 0.7, align: "center", fontSize: 26, bold: true, color: c.c, fontFace: "Cambria" });
    s.addText(c.l, { x: x + 0.1, y: y + 0.9, w: cw - 0.2, h: 0.5, align: "center", fontSize: 11, color: INK, fontFace: "Calibri" });
  });

  s.addText("Data quality fixes applied", { x: 0.6, y: 3.7, w: 6, h: 0.4, fontSize: 16, bold: true, color: NAVY, fontFace: "Cambria" });
  const fixes = [
    "Standardized department names (trailing whitespace, inconsistent casing)",
    "Rebuilt a corrupted performance-score mapping (was null for 94% of records)",
    "Parsed and validated all date fields (start date, DOB, survey, training)",
    "Confirmed no missing proficiency, engagement, or satisfaction scores after cleaning",
  ];
  s.addText(fixes.map(t => ({ text: t, options: { bullet: true, breakLine: true } })),
    { x: 0.6, y: 4.15, w: 11.8, h: 2.2, fontSize: 13, color: INK, fontFace: "Calibri", paraSpaceAfter: 8, lineSpacing: 18 });
  addFooter(s, 9);
  s.addNotes("PRESENTER 3: Walk through the cleaning stats. The broken performance-score field is a good story -- we didn't trust the data blindly, we validated it first.");
}

// =========================================================
// SLIDE 10 — EXPLORATORY DATA ANALYSIS
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText("Exploratory data analysis", { x: 0.6, y: 0.45, w: 11, h: 0.6, fontSize: 28, bold: true, color: INK, fontFace: "Cambria" });
  s.addText("Understanding the shape of the workforce before building KPIs", { x: 0.6, y: 1.1, w: 10, h: 0.4, fontSize: 13.5, color: MUTED, italic: true, fontFace: "Calibri" });

  const deptData = [{
    name: "Headcount",
    labels: ["Production", "IT/IS", "Sales", "Software Eng", "Admin", "Exec Office"],
    values: [1910, 409, 311, 112, 79, 24],
  }];
  s.addText("Headcount by department", { x: 0.6, y: 1.75, w: 6, h: 0.35, fontSize: 13, bold: true, color: NAVY, fontFace: "Calibri" });
  s.addChart(pres.charts.BAR, deptData, {
    x: 0.6, y: 2.1, w: 6.2, h: 3.0,
    barDir: "bar",
    chartColors: [NAVY],
    showLegend: false, showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 10,
    catAxisLabelFontSize: 10.5, valAxisLabelFontSize: 10, valAxisMinVal: 0,
    valGridLine: { color: "E5E5E5", size: 0.5 }, catGridLine: { style: "none" },
  });
  s.addText("Production dominates headcount (67%) -- any org-wide fix must work there first.",
    { x: 0.6, y: 5.2, w: 6.2, h: 0.6, fontSize: 11.5, italic: true, color: MUTED, fontFace: "Calibri", lineSpacing: 14 });

  s.addShape("roundRect", { x: 7.1, y: 1.75, w: 5.6, h: 4.6, rectRadius: 0.08, fill: { color: CARD }, line: { type: "none" } });
  s.addText("Distribution snapshot", { x: 7.35, y: 1.95, w: 5.1, h: 0.4, fontSize: 14, bold: true, color: NAVY, fontFace: "Cambria" });
  const snap = [
    "Age: 17-82 years, average 49 -- a wide-tenure workforce",
    "Experience: 3-8 years, average 5.5 -- fairly narrow band",
    "Training type: 50/50 split, Internal vs External",
    "Performance: 79% \u201cFully Meets\u201d, 12% \u201cExceeds\u201d, 9% below expectation",
  ];
  s.addText(snap.map(t => ({ text: t, options: { bullet: true, breakLine: true } })),
    { x: 7.35, y: 2.45, w: 5.1, h: 2.3, fontSize: 12, color: INK, fontFace: "Calibri", paraSpaceAfter: 10, lineSpacing: 16 });

  s.addShape("line", { x: 7.35, y: 4.85, w: 5.1, h: 0, line: { color: "D8DCE6", width: 1 } });
  s.addText("Notable finding: engagement, satisfaction, work-life balance, and manager rating are all nearly uncorrelated with each other (r \u2248 0.00-0.02) -- they measure genuinely different things, which is why our Skill-Readiness Score blends all of them rather than picking one.",
    { x: 7.35, y: 5.05, w: 5.1, h: 1.25, fontSize: 11.5, italic: true, color: INK, fontFace: "Calibri", lineSpacing: 15 });
  addFooter(s, 10);
  s.addNotes("PRESENTER 3: The near-zero correlation finding is subtle but important -- it's the justification for why the readiness score is a blend, not a single metric. This is a good 'decisions not code' moment.");
}

// =========================================================
// SLIDE 11 — DATA VISUALIZATION & INSIGHTS
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText("Data visualization & insights", { x: 0.6, y: 0.4, w: 11, h: 0.6, fontSize: 27, bold: true, color: INK, fontFace: "Cambria" });
  s.addText("76.9% of employees show a skill / role mismatch -- and it concentrates in specific places", { x: 0.6, y: 1.05, w: 12, h: 0.4, fontSize: 13, color: MUTED, italic: true, fontFace: "Calibri" });

  const seg = [{
    name: "Employees",
    labels: ["Developing", "High performer", "Strong", "Solid", "Critical risk"],
    values: [684, 668, 656, 625, 212],
  }];
  s.addText("Workforce risk segments", { x: 0.6, y: 1.55, w: 5.8, h: 0.3, fontSize: 12, bold: true, color: NAVY, fontFace: "Calibri" });
  s.addChart(pres.charts.DOUGHNUT, seg, {
    x: 0.6, y: 1.85, w: 5.8, h: 2.55,
    chartColors: [ICE, NAVY, "5B78B5", AMBER, RISK],
    showLegend: true, legendPos: "r", legendFontSize: 9.5,
    showValue: true, dataLabelColor: WHITE, dataLabelFontSize: 9, dataLabelPosition: "ctr",
  });

  const deptReady = [{
    name: "Avg readiness",
    labels: ["Exec Office", "Production", "IT/IS", "Sales", "SW Eng", "Admin"],
    values: [44.5, 48.1, 48.8, 50.8, 51.7, 52.0],
  }];
  s.addText("Avg skill-readiness by department", { x: 6.9, y: 1.55, w: 5.8, h: 0.3, fontSize: 12, bold: true, color: NAVY, fontFace: "Calibri" });
  s.addChart(pres.charts.BAR, deptReady, {
    x: 6.9, y: 1.85, w: 5.8, h: 2.55,
    barDir: "bar", chartColors: [NAVY],
    showLegend: false, showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 9.5,
    catAxisLabelFontSize: 9.5, valAxisLabelFontSize: 9, valAxisMinVal: 0, valAxisMaxVal: 62,
    valGridLine: { color: "E5E5E5", size: 0.5 }, catGridLine: { style: "none" },
  });

  const topGap = [{
    name: "Capability gap index",
    labels: ["Principal Data Arch", "Enterprise Arch", "Dir Ops (Prod)", "President & CEO", "IT Mgr - Infra"],
    values: [66.7, 67.4, 70.0, 72.2, 74.0],
  }];
  s.addText("Top 5 roles by capability gap", { x: 0.6, y: 4.6, w: 5.8, h: 0.3, fontSize: 12, bold: true, color: NAVY, fontFace: "Calibri" });
  s.addChart(pres.charts.BAR, topGap, {
    x: 0.6, y: 4.9, w: 5.8, h: 2.1,
    barDir: "bar", chartColors: [RISK],
    showLegend: false, showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 9,
    catAxisLabelFontSize: 9, valAxisLabelFontSize: 9, valAxisMinVal: 0, valAxisMaxVal: 82,
    valGridLine: { color: "E5E5E5", size: 0.5 }, catGridLine: { style: "none" },
  });

  const outcomeGap = [{
    name: "Gap rate %",
    labels: ["Completed", "Passed", "Incomplete", "Failed"],
    values: [54.7, 54.3, 100, 100],
  }];
  s.addText("Gap rate by training outcome", { x: 6.9, y: 4.6, w: 5.8, h: 0.3, fontSize: 12, bold: true, color: NAVY, fontFace: "Calibri" });
  s.addChart(pres.charts.BAR, outcomeGap, {
    x: 6.9, y: 4.9, w: 5.8, h: 2.1,
    chartColors: [AMBER, AMBER, RISK, RISK],
    showLegend: false, showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 9.5,
    catAxisLabelFontSize: 9.5, valAxisLabelFontSize: 9, valAxisMinVal: 0, valAxisMaxVal: 115,
    valGridLine: { color: "E5E5E5", size: 0.5 }, catGridLine: { style: "none" },
  });
  addFooter(s, 11);
  s.addNotes("PRESENTER 4: Four charts, one story: the gap is everywhere (donut), worst in Exec Office & Production (bar), concentrated in IT/IS leadership roles (top-5), and even 'successful' training only closes it about half the time (outcome chart). Pause on the donut first -- even the best segment is 63% gapped.");
}

// =========================================================
// SLIDE 12 — KEY INSIGHTS & RECOMMENDATIONS
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText("Key insights & recommendations", { x: 0.6, y: 0.45, w: 11, h: 0.6, fontSize: 27, bold: true, color: INK, fontFace: "Cambria" });
  s.addText("Regression confirms: department explains the gap far more than training spend (p<0.05) -- redirect budget, prioritized below",
    { x: 0.6, y: 1.1, w: 12, h: 0.5, fontSize: 12.5, color: MUTED, italic: true, fontFace: "Calibri", lineSpacing: 15 });

  const recs = [
    { n: "1", t: "Fix training completion first", d: "51% of training ends Failed/Incomplete. Diagnose drop-off causes before adding new programs.", tag: "Quick win", c: GREEN },
    { n: "2", t: "Realign training to role need", d: "Only 23% of successful training matches the employee's actual role. Build per-role learning paths.", tag: "High impact", c: RISK },
    { n: "3", t: "Prioritize Production department", d: "Largest workforce, statistically significant gap driver, 807 High-priority employees.", tag: "High impact", c: RISK },
    { n: "4", t: "Shore up IT/IS technical bench", d: "4 of the top 5 worst-gap roles are infrastructure/architecture -- a succession risk.", tag: "High impact", c: RISK },
    { n: "5", t: "Close the Executive Office gap", d: "Lowest readiness score org-wide, but small headcount -- a fast, visible win.", tag: "Quick win", c: GREEN },
    { n: "6", t: "Redirect, don't just increase, budget", d: "Spend showed no measurable effect on outcomes. Fund targeted paths, track ROI per program.", tag: "High impact", c: RISK },
  ];
  const cw = 5.9, chh = 1.35, gapx = 0.3, gapy = 0.18, x0 = 0.6, y0 = 1.85;
  recs.forEach((r, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = x0 + col * (cw + gapx);
    const y = y0 + row * (chh + gapy);
    s.addShape("roundRect", { x, y, w: cw, h: chh, rectRadius: 0.08, fill: { color: CARD }, line: { type: "none" } });
    iconCircle(s, x + 0.2, y + 0.33, 0.68, r.n, NAVY, WHITE);
    s.addText(r.t, { x: x + 1.05, y: y + 0.12, w: cw - 1.9, h: 0.4, fontSize: 12.5, bold: true, color: NAVY, fontFace: "Calibri" });
    s.addText(r.d, { x: x + 1.05, y: y + 0.48, w: cw - 1.25, h: 0.8, fontSize: 10, color: INK, fontFace: "Calibri", lineSpacing: 12.5 });
    s.addShape("roundRect", { x: x + cw - 1.5, y: y + 0.14, w: 1.3, h: 0.3, rectRadius: 0.15, fill: { color: r.c }, line: { type: "none" } });
    s.addText(r.tag, { x: x + cw - 1.5, y: y + 0.14, w: 1.3, h: 0.3, align: "center", valign: "middle", fontSize: 8, bold: true, color: WHITE, fontFace: "Calibri" });
  });
  addFooter(s, 12);
  s.addNotes("PRESENTER 4: For each recommendation, land the 'so what' -- e.g. #3 Production isn't just a stat, it means the reskilling budget should weight toward Production first because that's where the ROI is largest. Tie every card back to a business action.");
}

// =========================================================
// SLIDE 13 — CHALLENGES & LEARNINGS
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText("Challenges & learnings", { x: 0.6, y: 0.45, w: 10, h: 0.6, fontSize: 30, bold: true, color: INK, fontFace: "Cambria" });
  s.addText("Being honest about what didn't go smoothly -- and what we did about it", { x: 0.6, y: 1.1, w: 11, h: 0.4, fontSize: 13.5, color: MUTED, italic: true, fontFace: "Calibri" });

  const items = [
    { t: "A broken data field", d: "The provided performance-score field was null for 94% of records. We validated before trusting it, and rebuilt the mapping ourselves." },
    { t: "No native skill taxonomy", d: "The dataset has no skill-tag field. We built a role-to-skill proxy from department and training data -- a real limitation, not a hidden one." },
    { t: "Weak statistical signal", d: "Regression and classifier results were honest but modest (low R\u00b2, imbalanced recall). We reported this plainly rather than overselling the model." },
    { t: "Team coordination", d: "Aligning five people's analysis into one consistent KPI framework took iteration -- we settled on shared definitions early in week two." },
  ];
  const cw = 5.9, chh = 1.9, gapx = 0.3, gapy = 0.25, x0 = 0.6, y0 = 1.8;
  items.forEach((it, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = x0 + col * (cw + gapx);
    const y = y0 + row * (chh + gapy);
    s.addShape("roundRect", { x, y, w: cw, h: chh, rectRadius: 0.08, fill: { color: CARD }, line: { type: "none" } });
    iconCircle(s, x + 0.25, y + 0.25, 0.5, "!", AMBER, WHITE);
    s.addText(it.t, { x: x + 0.95, y: y + 0.22, w: cw - 1.2, h: 0.55, fontSize: 14, bold: true, color: NAVY, fontFace: "Calibri" });
    s.addText(it.d, { x: x + 0.3, y: y + 0.85, w: cw - 0.6, h: 0.95, fontSize: 11.5, color: INK, fontFace: "Calibri", lineSpacing: 15 });
  });
  addFooter(s, 13);
  s.addNotes("PRESENTER 5: Real projects are never perfect -- this slide builds credibility. Especially call out the weak regression signal: it's a finding, not a failure, and it directly motivates the future-scope recommendation to capture real skill data.");
}

// =========================================================
// SLIDE 14 — PROJECT DEMO & GIT REPO
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  s.addText("Project demo & Git repository", { x: 0.6, y: 0.45, w: 11, h: 0.6, fontSize: 28, bold: true, color: INK, fontFace: "Cambria" });
  s.addText("Everything shown today is reproducible from the repo below", { x: 0.6, y: 1.1, w: 11, h: 0.4, fontSize: 13.5, color: MUTED, italic: true, fontFace: "Calibri" });

  s.addShape("roundRect", { x: 0.6, y: 1.75, w: 12.1, h: 2.0, rectRadius: 0.1, fill: { color: NAVY }, line: { type: "none" } });
  s.addText("Live dashboard demo", { x: 0.95, y: 1.98, w: 6, h: 0.4, fontSize: 14, bold: true, color: ICE, fontFace: "Cambria" });
  s.addText("streamlit run app.py", { x: 0.95, y: 2.45, w: 6, h: 0.45, fontSize: 15, color: WHITE, fontFace: "Courier New" });
  s.addText("Filter by department, risk segment, and reskilling priority -- charts and the employee table update live.",
    { x: 0.95, y: 3.0, w: 6.0, h: 0.65, fontSize: 11.5, italic: true, color: ICE, fontFace: "Calibri", lineSpacing: 14 });

  s.addShape("roundRect", { x: 7.4, y: 1.98, w: 5.0, h: 1.55, rectRadius: 0.08, fill: { color: WHITE }, line: { type: "none" } });
  s.addText("GitHub repository", { x: 7.65, y: 2.15, w: 4.5, h: 0.35, fontSize: 12.5, bold: true, color: NAVY, fontFace: "Calibri" });
  s.addText("github.com/ishanrai19/Workforce-Skill-Gap-and-Readiness-Analytics", {
    x: 7.65, y: 2.55, w: 4.5, h: 0.75, fontSize: 10.5, color: INK, fontFace: "Courier New",
    hyperlink: { url: "https://github.com/ishanrai19/Workforce-Skill-Gap-and-Readiness-Analytics/tree/main" }
  });

  s.addText("What's in the repo", { x: 0.6, y: 4.0, w: 6, h: 0.4, fontSize: 15, bold: true, color: NAVY, fontFace: "Cambria" });
  const repo = [
    "Data cleaning, taxonomy, KPI, regression, and ML scripts (step 1-5)",
    "Streamlit dashboard app (app.py) with live filters",
    "This presentation's generation script",
    "Source dataset and all intermediate output CSVs",
  ];
  s.addText(repo.map(t => ({ text: t, options: { bullet: true, breakLine: true } })),
    { x: 0.6, y: 4.45, w: 11.8, h: 2.2, fontSize: 13, color: INK, fontFace: "Calibri", paraSpaceAfter: 8, lineSpacing: 17 });
  addFooter(s, 14);
  s.addNotes("PRESENTER 5: Switch to the actual browser/terminal here for the live demo. Show: filtering by department, the KPI cards updating, and the employee-level table. Keep it under 2 minutes -- rehearse the click path beforehand so nothing stalls live.");
}

// =========================================================
// SLIDE 15 — CONCLUSION & FUTURE SCOPE
// =========================================================
{
  let s = pres.addSlide();
  s.background = { color: NAVY };
  s.addText("Conclusion & future scope", { x: 0.9, y: 0.6, w: 11, h: 0.7, fontSize: 32, bold: true, color: WHITE, fontFace: "Cambria" });

  s.addText("Conclusion", { x: 0.9, y: 1.7, w: 5.6, h: 0.4, fontSize: 16, bold: true, color: ICE, fontFace: "Cambria" });
  const concl = [
    "The skill gap is systemic (76.9%) -- not a small pocket of underperformers",
    "Department and role explain the gap far more than training spend does",
    "The dashboard turns this from a one-time report into an ongoing tool",
  ];
  s.addText(concl.map(t => ({ text: t, options: { bullet: true, breakLine: true } })),
    { x: 0.9, y: 2.15, w: 5.7, h: 2.7, fontSize: 13, color: WHITE, fontFace: "Calibri", paraSpaceAfter: 12, lineSpacing: 17 });

  s.addText("Future scope", { x: 6.9, y: 1.7, w: 5.6, h: 0.4, fontSize: 16, bold: true, color: ICE, fontFace: "Cambria" });
  const future = [
    "Capture real skill certifications -- replace the taxonomy proxy with true data",
    "Integrate live with the HRIS for automatic quarterly refresh",
    "Expand ML: richer features should sharpen gap-risk prediction",
    "Track training ROI per program once spend is properly targeted",
  ];
  s.addText(future.map(t => ({ text: t, options: { bullet: true, breakLine: true } })),
    { x: 6.9, y: 2.15, w: 5.7, h: 2.7, fontSize: 13, color: WHITE, fontFace: "Calibri", paraSpaceAfter: 12, lineSpacing: 17 });

  s.addText("Thank you -- questions and discussion", { x: 0.9, y: 6.5, w: 10, h: 0.5, fontSize: 15, italic: true, color: ICE, fontFace: "Calibri" });
  addFooter(s, 15);
  s.addNotes("PRESENTER 5: Close by connecting back to the opening problem statement -- leadership now has visibility they didn't have before. End on future scope so the project reads as ongoing, not finished. Open the floor for questions as a team, not just the last speaker.");
}


pres.writeFile({ fileName: "/home/claude/deck_capstone/final_capstone.pptx" }).then(() => console.log("saved"));
