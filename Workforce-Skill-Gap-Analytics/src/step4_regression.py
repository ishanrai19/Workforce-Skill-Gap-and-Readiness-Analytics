import pandas as pd
import numpy as np
import statsmodels.api as sm
import statsmodels.formula.api as smf
from config import STEP3_KPI, REGRESSION_RESULTS

df = pd.read_csv(STEP3_KPI)

# clean col names for formula api (no spaces/parens)
df = df.rename(columns={
    'Training Cost': 'TrainingCost',
    'Training Duration(Days)': 'TrainingDuration',
    'Engagement Score': 'EngagementScore',
    'Satisfaction Score': 'SatisfactionScore',
    'Work-Life Balance Score': 'WLBScore',
    'Current Employee Rating': 'CurrentRating',
})

# ---------------------------------------------------------
# Model 1: OLS - what drives Performance_Num
# ---------------------------------------------------------
m1 = smf.ols(
    'Performance_Num ~ TrainingCost + TrainingDuration + C(Training_Type) + '
    'Experience + Age + C(IsLeaderRole) + C(DepartmentType) + SkillMatched',
    data=df.rename(columns={'Training Type':'Training_Type'})
).fit()
print('=== MODEL 1: Drivers of Performance_Num ===')
print(m1.summary().tables[1])
print()

# ---------------------------------------------------------
# Model 2: OLS - what drives Engagement Score
# ---------------------------------------------------------
m2 = smf.ols(
    'EngagementScore ~ TrainingCost + TrainingDuration + C(Training_Type) + '
    'Experience + Age + C(IsLeaderRole) + C(DepartmentType) + SkillMatched',
    data=df.rename(columns={'Training Type':'Training_Type'})
).fit()
print('=== MODEL 2: Drivers of Engagement Score ===')
print(m2.summary().tables[1])
print()

# ---------------------------------------------------------
# Model 3: Logistic - what predicts SkillGapFlag (True=gap)
# ---------------------------------------------------------
df['SkillGapFlag_num'] = df['SkillGapFlag'].astype(int)
m3 = smf.logit(
    'SkillGapFlag_num ~ TrainingCost + TrainingDuration + C(Training_Type) + '
    'Experience + Age + C(IsLeaderRole) + C(DepartmentType)',
    data=df.rename(columns={'Training Type':'Training_Type'})
).fit(disp=0)
print('=== MODEL 3: What predicts Skill Gap (logit, coef=log-odds) ===')
print(m3.summary().tables[1])
print()
print('Pseudo R2:', round(m3.prsquared, 3))

# save model summaries to text file
with open(REGRESSION_RESULTS, 'w') as f:
    f.write('MODEL 1: Drivers of Performance\n')
    f.write(str(m1.summary()))
    f.write('\n\nMODEL 2: Drivers of Engagement\n')
    f.write(str(m2.summary()))
    f.write('\n\nMODEL 3: Predictors of Skill Gap\n')
    f.write(str(m3.summary()))
print()
print('saved regression_results.txt')
