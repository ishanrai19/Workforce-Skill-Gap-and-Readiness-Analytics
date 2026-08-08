import pandas as pd
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import seaborn as sns
import os
from config import STEP4_ML, GAP_BY_ROLE, FIGURES_DIR

sns.set_style('whitegrid')
plt.rcParams['font.family'] = 'DejaVu Sans'

NAVY  = '#1E2761'
RISK  = '#C0392B'
AMBER = '#D98E00'
GREEN = '#1B7A43'
ICE   = '#CADCFC'
MID   = '#5B78B5'

df = pd.read_csv(STEP4_ML)
gap_role = pd.read_csv(GAP_BY_ROLE)

OUT = FIGURES_DIR

def save(name):
    plt.tight_layout()
    plt.savefig(f'{OUT}/{name}', dpi=150, bbox_inches='tight')
    plt.close()

# ============================================================
# FIG 1 — Headcount by department
# ============================================================
fig, ax = plt.subplots(figsize=(8, 4.2))
counts = df['DepartmentType'].value_counts().sort_values()
ax.barh(counts.index, counts.values, color=NAVY)
for i, v in enumerate(counts.values):
    ax.text(v + 25, i, f'{v:,}', va='center', fontsize=10)
ax.set_xlabel('Employees')
ax.set_title('Workforce Distribution by Department', fontsize=13, weight='bold')
ax.set_xlim(0, counts.max() * 1.15)
save('fig1_headcount_by_department.png')

# ============================================================
# FIG 2 — Performance score distribution
# ============================================================
fig, ax = plt.subplots(figsize=(7.5, 4.2))
order = ['PIP', 'Needs Improvement', 'Fully Meets', 'Exceeds']
vals = df['Performance Score'].value_counts().reindex(order)
ax.bar(order, vals.values, color=[RISK, AMBER, NAVY, GREEN])
for i, v in enumerate(vals.values):
    pct = 100 * v / len(df)
    ax.text(i, v + 35, f'{v:,}\n({pct:.1f}%)', ha='center', fontsize=9.5)
ax.set_ylabel('Employees')
ax.set_title('Performance Rating Distribution', fontsize=13, weight='bold')
ax.set_ylim(0, vals.max() * 1.20)
plt.xticks(rotation=12)
save('fig2_performance_distribution.png')

# ============================================================
# FIG 3 — Training outcome distribution
# ============================================================
fig, ax = plt.subplots(figsize=(7.5, 4.2))
oc_order = ['Completed', 'Passed', 'Incomplete', 'Failed']
oc = df['Training Outcome'].value_counts().reindex(oc_order)
ax.bar(oc_order, oc.values, color=[GREEN, GREEN, AMBER, RISK])
for i, v in enumerate(oc.values):
    pct = 100 * v / len(df)
    ax.text(i, v + 12, f'{v:,}\n({pct:.1f}%)', ha='center', fontsize=9.5)
ax.set_ylabel('Training Records')
ax.set_title('Training Outcome Distribution', fontsize=13, weight='bold')
ax.set_ylim(0, oc.max() * 1.20)
save('fig3_training_outcome.png')

# ============================================================
# FIG 4 — Training programme enrolment by type
# ============================================================
fig, ax = plt.subplots(figsize=(9, 4.4))
prog = pd.crosstab(df['Training Program Name'], df['Training Type'])
prog = prog.loc[prog.sum(axis=1).sort_values().index]
prog.plot(kind='barh', stacked=True, ax=ax, color=[NAVY, MID], width=0.7)
ax.set_xlabel('Employees')
ax.set_ylabel('')
ax.set_title('Training Programme Enrolment by Delivery Type', fontsize=13, weight='bold')
ax.legend(title='Delivery', loc='lower right', frameon=True)
save('fig4_programme_enrolment.png')

# ============================================================
# FIG 5 — Skill-readiness distribution by department (boxplot)
# ============================================================
fig, ax = plt.subplots(figsize=(9, 4.4))
order_d = df.groupby('DepartmentType')['SkillReadinessScore'].median().sort_values().index
sns.boxplot(data=df, y='DepartmentType', x='SkillReadinessScore',
            order=order_d, color=ICE, ax=ax, fliersize=2, linewidth=1.1)
means = df.groupby('DepartmentType')['SkillReadinessScore'].mean()
for i, d in enumerate(order_d):
    ax.scatter(means[d], i, color=RISK, s=42, zorder=5, marker='D')
ax.set_title('Skill-Readiness Score by Department', fontsize=13, weight='bold')
ax.set_xlabel('Skill-Readiness Score (0\u2013100)')
ax.set_ylabel('')
ax.scatter([], [], color=RISK, s=42, marker='D', label='Department mean')
ax.legend(loc='lower right', frameon=True)
save('fig5_readiness_by_department.png')

# ============================================================
# FIG 6 — Skill gap rate by department
# ============================================================
fig, ax = plt.subplots(figsize=(8, 4.2))
gap = (df.groupby('DepartmentType')['SkillGapFlag'].mean() * 100).sort_values()
ax.barh(gap.index, gap.values, color=RISK)
for i, v in enumerate(gap.values):
    ax.text(v + 1.0, i, f'{v:.1f}%', va='center', fontsize=10)
ax.axvline(df['SkillGapFlag'].mean() * 100, color=NAVY, ls='--', lw=1.6,
           label=f"Org average ({df['SkillGapFlag'].mean()*100:.1f}%)")
ax.set_xlabel('Skill Gap Rate (%)')
ax.set_xlim(0, 100)
ax.set_title('Skill Gap Rate by Department', fontsize=13, weight='bold')
ax.legend(loc='lower right', frameon=True)
save('fig6_gap_rate_by_department.png')

# ============================================================
# FIG 7 — Gap rate by training outcome
# ============================================================
fig, ax = plt.subplots(figsize=(7.5, 4.2))
og = (df.groupby('Training Outcome')['SkillGapFlag'].mean() * 100).reindex(oc_order)
ax.bar(oc_order, og.values, color=[AMBER, AMBER, RISK, RISK])
for i, v in enumerate(og.values):
    ax.text(i, v + 2, f'{v:.1f}%', ha='center', fontsize=10)
ax.set_ylabel('Skill Gap Rate (%)')
ax.set_ylim(0, 118)
ax.set_title('Skill Gap Rate by Training Outcome', fontsize=13, weight='bold')
save('fig7_gap_by_training_outcome.png')

# ============================================================
# FIG 8 — Top 10 roles by capability gap index
# ============================================================
fig, ax = plt.subplots(figsize=(9, 5))
top = gap_role.sort_values('CapabilityGapIndex', ascending=False).head(10).iloc[::-1]
labels = [f"{t}" for t in top['Title']]
ax.barh(labels, top['CapabilityGapIndex'], color=RISK)
for i, v in enumerate(top['CapabilityGapIndex']):
    ax.text(v + 0.8, i, f'{v:.1f}', va='center', fontsize=9.5)
ax.set_xlabel('Capability Gap Index (0\u2013100)')
ax.set_xlim(0, 85)
ax.set_title('Top 10 Roles by Capability Gap Index', fontsize=13, weight='bold')
save('fig8_top_roles_capability_gap.png')

# ============================================================
# FIG 9 — Workforce risk segments
# ============================================================
fig, ax = plt.subplots(figsize=(6.6, 5))
seg_order = ['Critical Risk', 'Developing', 'Solid', 'Strong', 'High Performer']
seg = df['RiskSegment'].value_counts().reindex(seg_order)
seg_colors = [RISK, AMBER, ICE, MID, NAVY]
wedges, texts, autotexts = ax.pie(
    seg.values, labels=seg.index, colors=seg_colors, autopct='%1.1f%%',
    startangle=90, wedgeprops=dict(width=0.42, edgecolor='white'),
    pctdistance=0.79, textprops={'fontsize': 10})
for at in autotexts:
    at.set_color('white'); at.set_fontsize(9.5); at.set_weight('bold')
autotexts[2].set_color(NAVY)
ax.set_title('Workforce Risk Segments', fontsize=13, weight='bold', pad=14)
save('fig9_risk_segments.png')

# ============================================================
# FIG 10 — Reskilling priority by department (stacked)
# ============================================================
fig, ax = plt.subplots(figsize=(9, 4.4))
pri = pd.crosstab(df['DepartmentType'], df['ReskillingPriority'])
pri = pri[['High', 'Medium', 'Low']]
pri = pri.loc[pri.sum(axis=1).sort_values().index]
pri.plot(kind='barh', stacked=True, ax=ax, color=[RISK, AMBER, GREEN], width=0.72)
ax.set_xlabel('Employees')
ax.set_ylabel('')
ax.set_title('Reskilling Priority Distribution by Department', fontsize=13, weight='bold')
ax.legend(title='Priority', loc='lower right', frameon=True)
save('fig10_priority_by_department.png')

# ============================================================
# FIG 11 — Readiness profile across risk segments
# ============================================================
fig, ax = plt.subplots(figsize=(9, 4.4))
sns.boxplot(data=df, x='RiskSegment', y='SkillReadinessScore', order=seg_order,
            palette=seg_colors, ax=ax, fliersize=2, linewidth=1.1)
ax.set_title('Skill-Readiness Score Across Risk Segments', fontsize=13, weight='bold')
ax.set_xlabel('')
ax.set_ylabel('Skill-Readiness Score (0\u2013100)')
plt.xticks(rotation=12)
save('fig11_readiness_by_segment.png')

print('all figures saved')

# ---- console summary for the report tables ----
print('\nGap rate by dept:'); print((df.groupby('DepartmentType')['SkillGapFlag'].mean()*100).round(1))
print('\nReadiness by dept:'); print(df.groupby('DepartmentType')['SkillReadinessScore'].agg(['mean','std','count']).round(1))
print('\nSegment profile:')
print(df.groupby('RiskSegment')[['SkillReadinessScore','Performance_Num','Engagement Score','SkillGapFlag']].mean().round(2))
print('\nPriority counts:'); print(df['ReskillingPriority'].value_counts())
