import pandas as pd
import numpy as np
from config import RAW_DATA, STEP1_CLEAN

df = pd.read_csv(RAW_DATA)

# 1. strip whitespace all string cols
str_cols = df.select_dtypes(include='object').columns
for c in str_cols:
    df[c] = df[c].astype(str).str.strip()

# 2. dedupe check on Employee ID
dupe_count = df.duplicated(subset=['Employee ID']).sum()
print('Duplicate Employee IDs:', dupe_count)
df = df.drop_duplicates(subset=['Employee ID'], keep='first')

# 3. parse dates
date_cols = ['StartDate','DOB','Survey Date','Training Date']
for c in date_cols:
    df[c] = pd.to_datetime(df[c], errors='coerce', dayfirst=True)

# 4. rebuild Performance_Num properly (old col broken - only 1 category mapped)
perf_map = {'PIP':1, 'Needs Improvement':2, 'Fully Meets':3, 'Exceeds':4}
df['Performance_Num'] = df['Performance Score'].map(perf_map)
print('Performance_Num nulls after rebuild:', df['Performance_Num'].isnull().sum())

# 5. missing proficiency handling - Current Employee Rating has no nulls,
#    but check other proficiency-like fields for missing
proficiency_cols = ['Current Employee Rating','Engagement Score','Satisfaction Score','Work-Life Balance Score']
print(df[proficiency_cols].isnull().sum())
# fill any future missing with department median (none now, but safe)
for c in proficiency_cols:
    df[c] = df[c].fillna(df.groupby('DepartmentType')[c].transform('median'))

# 6. standardize categorical text (title case consistency)
for c in ['Title','BusinessUnit','DepartmentType','Division','Training Program Name','Training Type','Training Outcome']:
    df[c] = df[c].str.strip()

print(df.shape)
df.to_csv(STEP1_CLEAN, index=False)
print('saved')
