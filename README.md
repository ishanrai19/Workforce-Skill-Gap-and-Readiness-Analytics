# Workforce Skill Gap & Readiness Analytics

A data-driven diagnostic and reskilling strategy for HR leadership, built on 2,845 employee records across six departments.

The project takes raw HR data through cleaning, skill-taxonomy construction, KPI engineering, statistical driver analysis, and machine-learning segmentation — then surfaces the results through an interactive dashboard for managers.

---

## Problem

The organisation needs to prepare its workforce for future projects but lacks visibility into which employees are ready, where skills fall short of role requirements, which departments carry the highest capability risk, and whether training investment is closing gaps.

## Key findings

- **76.9%** of employees show a skill-role misalignment
- **49.2%** of training records end Incomplete or Failed
- Of training that *does* complete, only ~45% is aligned to the employee's role requirement
- **1,269** employees flagged High priority for reskilling — 807 of them in Production
- **212** employees fall in the Critical Risk segment

Full analysis: [`docs/EDA_Report.md`](docs/EDA_Report.md)

---

## Repository structure

```
.
├── app.py                      Streamlit dashboard
├── requirements.txt
├── data/
│   ├── raw/                    Source dataset
│   └── processed/              Pipeline outputs (generated)
├── figures/                    EDA charts (generated)
├── outputs/                    Model results (generated)
├── docs/
│   └── EDA_Report.md           Exploratory data analysis write-up
└── src/
    ├── config.py               Central path configuration
    ├── run_pipeline.py         Runs all stages in order
    ├── step1_clean.py          Cleaning and standardisation
    ├── step2_taxonomy.py       Skill taxonomy and gap flags
    ├── step3_kpi.py            Readiness and capability KPIs
    ├── step4_regression.py     Regression driver analysis
    ├── step5_ml.py             Clustering and classification
    ├── step6_eda.py            EDA figure generation
    └── build_presentation.js   Generates the capstone deck
```

---

## Getting started

```bash
git clone https://github.com/ishanrai19/Workforce-Skill-Gap-and-Readiness-Analytics.git
cd Workforce-Skill-Gap-and-Readiness-Analytics

pip install -r requirements.txt

# Run the full analysis pipeline
python src/run_pipeline.py

# Launch the dashboard
streamlit run app.py
```

Stages can also be run individually in order (`python src/step1_clean.py`, and so on). Each stage reads the output of the previous one, so they must be run sequentially on a fresh clone.

To regenerate the presentation deck:

```bash
npm install pptxgenjs
node src/build_presentation.js
```

---

## Methodology

| Stage | What it does |
|---|---|
| **1. Clean** | De-duplicates on employee ID, standardises categorical fields, parses dates, rebuilds the performance-score mapping |
| **2. Taxonomy** | Maps departments and job titles to required skills; links completed training to skills gained; flags misalignment |
| **3. KPIs** | Builds the Skill-Readiness Score (0–100 per employee), Capability Gap Index (per department × role), and Reskilling Priority tier |
| **4. Regression** | OLS models for performance and engagement; logistic model for skill-gap risk |
| **5. ML** | K-means clustering into five workforce risk segments; Random Forest classifier for gap risk |
| **6. EDA** | Generates the 11 figures used in the report and presentation |

### KPIs

**Skill-Readiness Score** — a 0–100 composite per employee, weighting performance (35%), skill-role match (25%), engagement (20%), and manager rating (20%).

**Capability Gap Index** — a 0–100 score per department × role, weighting gap rate (50%), low-performance rate (25%), and low-engagement rate (25%).

**Reskilling Priority** — High / Medium / Low, assigned from gap status combined with performance, engagement, and leadership responsibility.

---

## Dashboard

The Streamlit dashboard provides live filtering by department, risk segment, and reskilling priority, with KPI cards, departmental and role-level gap views, and an employee-level detail table for one-to-one reskilling conversations.

```bash
streamlit run app.py
```

Requires the pipeline to have been run first, so that `data/processed/` is populated.

---

## Notes on the data

The dataset is synthetic, generated for analysis and demonstration purposes. It contains no skill-tag field, so the skill taxonomy in stage 2 is derived from department, job title, and training records.
