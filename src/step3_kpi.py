import pandas as pd
import numpy as np
from config import STEP2_TAXONOMY, STEP3_KPI, GAP_BY_ROLE

df = pd.read_csv(STEP2_TAXONOMY)

# ---------------------------------------------------------
# KPI 1: Skill-Readiness Score (per employee, 0-100)
# blend: performance, engagement, skill match, training success
# ---------------------------------------------------------
def norm(s):
    return (s - s.min()) / (s.max() - s.min())

df['Perf_n']   = norm(df['Performance_Num'])
df['Eng_n']    = norm(df['Engagement Score'])
df['Rating_n'] = norm(df['Current Employee Rating'])
df['Match_n']  = df['SkillMatched'].astype(int)

df['SkillReadinessScore'] = (
      0.35 * df['Perf_n']
    + 0.20 * df['Eng_n']
    + 0.20 * df['Rating_n']
    + 0.25 * df['Match_n']
) * 100
df['SkillReadinessScore'] = df['SkillReadinessScore'].round(1)

# ---------------------------------------------------------
# KPI 2: Capability Gap Index (per Dept x Title) - 0-100, higher = worse
# blend: gap rate, low performance rate, low engagement rate
# ---------------------------------------------------------
grp = df.groupby(['DepartmentType', 'Title']).agg(
    Headcount=('Employee ID', 'count'),
    GapRate=('SkillGapFlag', 'mean'),
    AvgPerf=('Performance_Num', 'mean'),
    AvgEngagement=('Engagement Score', 'mean'),
    AvgReadiness=('SkillReadinessScore', 'mean'),
).reset_index()

grp['LowPerfRate'] = 1 - norm(grp['AvgPerf'])
grp['LowEngRate']  = 1 - norm(grp['AvgEngagement'])

grp['CapabilityGapIndex'] = (
      0.5 * grp['GapRate']
    + 0.25 * grp['LowPerfRate']
    + 0.25 * grp['LowEngRate']
) * 100
grp['CapabilityGapIndex'] = grp['CapabilityGapIndex'].round(1)

# ---------------------------------------------------------
# KPI 3: Reskilling Priority Tier (per employee)
# High = gap + (low perf or low engagement or leader role)
# ---------------------------------------------------------
def priority_tier(row):
    if row['SkillGapFlag'] and (row['Performance_Num'] <= 2 or row['Engagement Score'] <= 2):
        return 'High'
    elif row['SkillGapFlag'] and row['IsLeaderRole']:
        return 'High'
    elif row['SkillGapFlag']:
        return 'Medium'
    else:
        return 'Low'

df['ReskillingPriority'] = df.apply(priority_tier, axis=1)

# ---------------------------------------------------------
# Summary prints
# ---------------------------------------------------------
print('--- Skill Readiness Score distribution ---')
print(df['SkillReadinessScore'].describe().round(1))

print()
print('--- Reskilling Priority counts ---')
print(df['ReskillingPriority'].value_counts())

print()
print('--- Top 10 highest Capability Gap (Dept x Title) ---')
print(grp.sort_values('CapabilityGapIndex', ascending=False).head(10)
      [['DepartmentType','Title','Headcount','GapRate','CapabilityGapIndex']])

print()
print('--- Dept-level avg Skill Readiness ---')
print(df.groupby('DepartmentType')['SkillReadinessScore'].mean().round(1).sort_values())

df.to_csv(STEP3_KPI, index=False)
grp.to_csv(GAP_BY_ROLE, index=False)
print()
print('saved: hr_clean_step3.csv, capability_gap_by_role.csv')
