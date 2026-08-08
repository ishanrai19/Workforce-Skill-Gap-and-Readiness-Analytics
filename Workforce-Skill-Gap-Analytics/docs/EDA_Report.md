# Exploratory Data Analysis

## 1. Purpose and Approach

Exploratory Data Analysis was conducted to characterise the workforce, validate the outputs of the preprocessing stage, and establish the empirical basis for the skill-readiness KPI framework. The analysis proceeded in three layers: profiling the composition of the workforce, examining training delivery and outcomes, and evaluating the constructed readiness and capability-gap measures across departments, roles, and workforce segments.

The dataset comprises **2,845 employee records** spanning **six departments** and **31 distinct job titles**, with 51 structured fields covering demographics, performance ratings, engagement measures, and training history.

---

## 2. Workforce Composition

### 2.1 Departmental Distribution

![Workforce Distribution by Department](figures/fig1_headcount_by_department.png)

The organisation is production-weighted. **Production accounts for 1,910 employees — 67% of total headcount** — followed by IT/IS (409, 14%) and Sales (311, 11%). Software Engineering (112), Admin Offices (79), and Executive Office (24) together represent under 8% of the workforce.

This concentration is the single most important structural fact for interpreting the analysis that follows. Any organisation-wide metric is substantially driven by Production, and any intervention intended to move an enterprise-level number must operate at scale within that department. Conversely, the smaller functions — particularly Executive Office and Admin Offices — are addressable with far lower absolute effort, making them candidates for rapid, visible improvement.

### 2.2 Performance Rating Profile

![Performance Rating Distribution](figures/fig2_performance_distribution.png)

Performance ratings cluster heavily in the central band. **79.1% of employees are rated "Fully Meets"**, with 12.2% rated "Exceeds" and 8.7% falling below expectation ("Needs Improvement" 5.7%, "PIP" 3.0%).

Two implications follow. First, the organisation has a broad, stable core of employees meeting requirements — the capability challenge is not primarily one of underperformance. Second, because four-fifths of the workforce shares a single rating value, performance alone cannot differentiate readiness for future work. This finding directly motivated the decision to construct a composite Skill-Readiness Score blending performance with engagement, manager rating, and skill alignment rather than relying on the performance field in isolation.

---

## 3. Training Delivery and Outcomes

### 3.1 Outcome Distribution

![Training Outcome Distribution](figures/fig3_training_outcome.png)

Training outcomes are distributed across four states: Completed (737, 25.9%), Passed (709, 24.9%), Incomplete (731, 25.7%), and Failed (668, 23.5%).

Treating Completed and Passed as successful completion, **1,446 employees (50.8%) successfully concluded their training, while 1,399 (49.2%) did not**. Nearly half of all training activity therefore fails to deliver a completed capability outcome. This represents the clearest and most directly actionable finding in the exploratory phase: before any question of *which* skills to train, the organisation faces a fundamental throughput problem in how training is delivered and completed.

### 3.2 Programme Enrolment and Delivery Mode

![Training Programme Enrolment by Delivery Type](figures/fig4_programme_enrolment.png)

Five training programmes are in use across the organisation. Communication Skills draws the largest enrolment (633), followed by Project Management (585), Leadership Development (544), Technical Skills (543), and Customer Service (540) — a broadly balanced distribution across the portfolio.

Delivery is split almost exactly evenly between Internal (1,421) and External (1,424) provision, and this balance holds consistently within each individual programme. The organisation therefore does not currently differentiate delivery mode by subject matter — internal and external routes are used interchangeably rather than being matched to the type of capability being built.

---

## 4. Skill-Readiness Analysis

### 4.1 Readiness Distribution by Department

![Skill-Readiness Score by Department](figures/fig5_readiness_by_department.png)

The Skill-Readiness Score (0–100) blends performance, engagement, manager rating, and skill-role alignment into a single per-employee measure. The organisation-wide mean is **48.7**.

| Department | Mean | Std Dev | Headcount |
|---|---|---|---|
| Admin Offices | 52.0 | 17.2 | 79 |
| Software Engineering | 51.7 | 13.2 | 112 |
| Sales | 50.8 | 15.3 | 311 |
| IT/IS | 48.8 | 14.9 | 409 |
| Production | 48.1 | 15.0 | 1,910 |
| Executive Office | 44.5 | 12.5 | 24 |

Executive Office records the lowest mean readiness at 44.5, some 7.5 points below the leading department. Production, carrying two-thirds of the workforce, sits below the organisational average at 48.1.

The boxplots also show substantial dispersion within every department — standard deviations of 12 to 17 points, with individual scores spanning roughly 10 to 90. Readiness is therefore an individual-level attribute as much as a departmental one, which supports a two-track intervention design: departmental programmes to shift the group average, combined with targeted individual action for employees at the low end of every function.

### 4.2 Skill Gap Rate

![Skill Gap Rate by Department](figures/fig6_gap_rate_by_department.png)

An employee is flagged as gapped where their successfully completed training does not align with the skills required by their role, as defined by the skill taxonomy. On this basis, **76.9% of the workforce shows a skill-role misalignment**.

Gap rates by department range from 63.4% (Software Engineering) to 79.4% (Production):

| Department | Gap Rate | Headcount |
|---|---|---|
| Production | 79.4% | 1,910 |
| Executive Office | 79.2% | 24 |
| IT/IS | 76.0% | 409 |
| Sales | 69.5% | 311 |
| Admin Offices | 68.4% | 79 |
| Software Engineering | 63.4% | 112 |

Production and Executive Office carry the highest misalignment rates. In absolute terms the picture is dominated by Production, where a 79.4% gap rate translates to approximately 1,517 employees.

### 4.3 Gap Rate by Training Outcome

![Skill Gap Rate by Training Outcome](figures/fig7_gap_by_training_outcome.png)

Decomposing the gap by training outcome isolates two distinct problems.

Employees whose training ended Incomplete or Failed show a **100% gap rate** by construction — no capability was acquired. Employees who successfully completed training, however, still show gap rates of **54.7% (Completed) and 54.3% (Passed)**.

This is a significant diagnostic result. Even among employees who successfully finished their training, only around 45% received training aligned to the skills their role requires. The organisation therefore faces two independent failures operating in sequence: a **completion problem** (half of training does not finish) layered beneath a **targeting problem** (half of what does finish is directed at the wrong capability). Addressing completion alone would leave the majority of the misalignment intact.

### 4.4 Role-Level Capability Gaps

![Top 10 Roles by Capability Gap Index](figures/fig8_top_roles_capability_gap.png)

The Capability Gap Index aggregates gap rate, low-performance rate, and low-engagement rate at the department-by-role level, scored 0–100.

The ten highest-scoring roles are led by **IT Manager – Infrastructure (74.0)**, **President & CEO (72.2)**, **Director of Operations – Production (70.0)**, **Enterprise Architect (67.4)**, and **Principal Data Architect (66.7)**.

Two patterns are evident. First, technical infrastructure and architecture roles concentrated in IT/IS occupy four of the top five positions — these are specialist, hard-to-replace positions where capability shortfalls carry disproportionate operational risk. Second, several senior leadership titles appear high in the ranking, indicating that misalignment is not confined to junior or operational staff. Both groups are characterised by low headcount and high organisational leverage, making them efficient targets for focused intervention.

---

## 5. Workforce Segmentation

### 5.1 Risk Segments

![Workforce Risk Segments](figures/fig9_risk_segments.png)

K-means clustering across readiness, performance, engagement, satisfaction, work-life balance, and experience produced five workforce segments:

| Segment | Employees | Share | Mean Readiness | Gap Rate |
|---|---|---|---|---|
| Critical Risk | 212 | 7.5% | 29.3 | 84% |
| Developing | 684 | 24.0% | 40.9 | 87% |
| Solid | 625 | 22.0% | 42.0 | 83% |
| Strong | 656 | 23.1% | 58.2 | 72% |
| High Performer | 668 | 23.5% | 59.9 | 63% |

![Skill-Readiness Score Across Risk Segments](figures/fig11_readiness_by_segment.png)

The segmentation separates cleanly on readiness, with means ranging from 29.3 to 59.9 and limited overlap between the lower and upper pairs of segments.

The **Critical Risk** segment — 212 employees, 7.5% of the workforce — combines the lowest readiness scores with the weakest performance profile. Its size makes individual case management feasible, and its profile makes it the highest-urgency group.

Notably, gap rates remain elevated across all five segments, reaching 63% even among High Performers. Skill-role misalignment is therefore not a characteristic of underperforming employees; it is distributed throughout the organisation and affects capable, engaged staff alongside those who are struggling. This reframes the issue from a performance-management concern to a training-allocation concern.

### 5.2 Reskilling Priority

![Reskilling Priority Distribution by Department](figures/fig10_priority_by_department.png)

Each employee is assigned a reskilling priority tier based on gap status combined with performance, engagement, and leadership responsibility:

| Priority | Employees | Share |
|---|---|---|
| High | 1,269 | 44.6% |
| Medium | 918 | 32.3% |
| Low | 658 | 23.1% |

**Production accounts for 807 of the 1,269 High-priority employees — 64% of the total** — with IT/IS contributing a further 191 and Sales 196. The remaining departments together account for fewer than 80.

For workforce planning purposes this concentration is advantageous: it means a single departmental programme, correctly designed for Production, would reach nearly two-thirds of the organisation's most urgent reskilling need. The smaller departments, by contrast, are better addressed through targeted individual planning given their limited absolute numbers.

---

## 6. Summary of Findings

1. **The workforce is production-weighted.** Production carries 67% of headcount and 64% of all High-priority reskilling cases; enterprise-level metrics are effectively Production metrics.

2. **Performance ratings are compressed.** With 79% of employees rated "Fully Meets", performance alone cannot differentiate future readiness — supporting the use of a composite readiness measure.

3. **Half of all training does not complete.** 49.2% of training records end Incomplete or Failed, representing a throughput failure prior to any question of content or targeting.

4. **Successful training is frequently misdirected.** Among employees who did complete training, approximately 45% received training matched to their role's requirements — a targeting problem distinct from, and additional to, the completion problem.

5. **Misalignment is organisation-wide.** The 76.9% overall gap rate persists across all workforce segments, standing at 63% even among High Performers.

6. **Capability risk concentrates in technical leadership.** IT infrastructure and architecture roles occupy four of the five highest Capability Gap Index positions, with senior leadership titles also ranking highly.

7. **Intervention targets are clearly identifiable.** 212 employees fall in the Critical Risk segment; 1,269 are flagged High priority for reskilling, with Production representing the largest single addressable concentration.
