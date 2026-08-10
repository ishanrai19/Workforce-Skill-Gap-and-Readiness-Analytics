import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix
from sklearn.metrics import silhouette_score
from config import STEP3_KPI, STEP4_ML

df = pd.read_csv(STEP3_KPI)

# ===========================================================
# PART A: KMeans clustering -> workforce risk segments
# ===========================================================
cluster_feats = ['SkillReadinessScore','Performance_Num','Engagement Score',
                  'Satisfaction Score','Work-Life Balance Score','Experience']

X = df[cluster_feats].copy()
X = X.fillna(X.median())
Xs = StandardScaler().fit_transform(X)

# quick k selection via silhouette (k=3..5)
best_k, best_sil = None, -1
for k in [3,4,5]:
    km = KMeans(n_clusters=k, random_state=42, n_init=10).fit(Xs)
    sil = silhouette_score(Xs, km.labels_)
    print(f'k={k} silhouette={sil:.3f}')
    if sil > best_sil:
        best_sil, best_k = sil, k

print(f'Chosen k={best_k}')
km = KMeans(n_clusters=best_k, random_state=42, n_init=10).fit(Xs)
df['RiskCluster'] = km.labels_

print()
print('--- Cluster profiles (mean values) ---')
profile = df.groupby('RiskCluster')[cluster_feats + ['SkillGapFlag']].mean().round(2)
profile['Headcount'] = df['RiskCluster'].value_counts()
print(profile)

# name clusters by readiness rank
rank = profile['SkillReadinessScore'].sort_values().index.tolist()
labels_map = {}
names = ['Critical Risk','Developing','Solid','Strong','High Performer']
for i, cid in enumerate(rank):
    labels_map[cid] = names[i]
df['RiskSegment'] = df['RiskCluster'].map(labels_map)
print()
print(df['RiskSegment'].value_counts())

# ===========================================================
# PART B: Classifier -> predict SkillGapFlag
# ===========================================================
clf_feats = ['Performance_Num','Engagement Score','Satisfaction Score',
             'Work-Life Balance Score','Experience','Age','Training Cost',
             'Training Duration(Days)']
cat_feats = ['DepartmentType','Training Type','IsLeaderRole']

Xc = pd.get_dummies(df[clf_feats + cat_feats], columns=cat_feats, drop_first=True)
yc = df['SkillGapFlag'].astype(int)

Xtr, Xte, ytr, yte = train_test_split(Xc, yc, test_size=0.25, random_state=42, stratify=yc)

rf = RandomForestClassifier(n_estimators=300, max_depth=6, random_state=42, class_weight='balanced')
rf.fit(Xtr, ytr)
pred = rf.predict(Xte)

print()
print('=== Classifier: predict SkillGapFlag ===')
print(classification_report(yte, pred))

imp = pd.Series(rf.feature_importances_, index=Xc.columns).sort_values(ascending=False)
print('--- Top 10 feature importances ---')
print(imp.head(10).round(3))

df.to_csv(STEP4_ML, index=False)
print()
print('saved hr_clean_step4_ml.csv')
