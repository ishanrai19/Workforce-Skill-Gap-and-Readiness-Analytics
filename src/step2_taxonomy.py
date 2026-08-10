import pandas as pd
from config import STEP1_CLEAN, STEP2_TAXONOMY

df = pd.read_csv(STEP1_CLEAN)

# ---- 1. Dept -> core required skills (domain skill need) ----
dept_skill_map = {
    'IT/IS':               ['Technical Skills', 'Project Management'],
    'Software Engineering':['Technical Skills', 'Project Management', 'Communication Skills'],
    'Sales':                ['Customer Service', 'Communication Skills'],
    'Production':           ['Technical Skills', 'Communication Skills'],
    'Admin Offices':        ['Communication Skills', 'Customer Service'],
    'Executive Office':     ['Leadership Development', 'Project Management', 'Communication Skills'],
}

# ---- 2. Title seniority -> extra Leadership requirement ----
leader_keywords = ['Manager', 'Director', 'CIO', 'CEO', 'President', 'Architect', 'VP']
def is_leader(title):
    return any(k in title for k in leader_keywords)

df['IsLeaderRole'] = df['Title'].apply(is_leader)

def required_skills(row):
    skills = set(dept_skill_map.get(row['DepartmentType'], []))
    if row['IsLeaderRole']:
        skills.add('Leadership Development')
    return sorted(skills)

df['RequiredSkills'] = df.apply(required_skills, axis=1)
df['RequiredSkillCount'] = df['RequiredSkills'].apply(len)

# ---- 3. Skill actually trained (counts if outcome = Completed or Passed) ----
SUCCESS_OUTCOMES = ['Completed', 'Passed']
df['SkillTrained'] = df.apply(
    lambda r: r['Training Program Name'] if r['Training Outcome'] in SUCCESS_OUTCOMES else None,
    axis=1
)

# ---- 4. Skill match / gap flag ----
def skill_match(row):
    if row['SkillTrained'] is None:
        return False
    return row['SkillTrained'] in row['RequiredSkills']

df['SkillMatched'] = df.apply(skill_match, axis=1)
df['SkillGapFlag'] = ~df['SkillMatched']   # True = gap exists

# ---- 5. quick summary ----
print('Leader roles:', df['IsLeaderRole'].sum())
print()
print('Skill match rate overall:', round(df['SkillMatched'].mean()*100,1), '%')
print()
print('Gap rate by Dept:')
print(df.groupby('DepartmentType')['SkillGapFlag'].mean().round(3)*100)
print()
print('Gap rate by Training Outcome:')
print(df.groupby('Training Outcome')['SkillGapFlag'].mean().round(3)*100)

df.to_csv(STEP2_TAXONOMY, index=False)
print('saved')
