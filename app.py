import streamlit as st
import pandas as pd
import plotly.express as px
from pathlib import Path

st.set_page_config(page_title="Workforce Skill Gap Dashboard", layout="wide")

DATA_DIR = Path(__file__).resolve().parent / "data" / "processed"

@st.cache_data
def load_data():
    df = pd.read_csv(DATA_DIR / "hr_clean_step4_ml.csv")
    gap = pd.read_csv(DATA_DIR / "capability_gap_by_role.csv")
    return df, gap

df, gap = load_data()

st.title("Workforce Skill Gap & Reskilling Dashboard")

# ---------------- Sidebar filters ----------------
st.sidebar.header("Filters")
dept_sel = st.sidebar.multiselect("Department", sorted(df['DepartmentType'].unique()),
                                    default=sorted(df['DepartmentType'].unique()))
seg_sel = st.sidebar.multiselect("Risk Segment", sorted(df['RiskSegment'].unique()),
                                   default=sorted(df['RiskSegment'].unique()))
priority_sel = st.sidebar.multiselect("Reskilling Priority", sorted(df['ReskillingPriority'].unique()),
                                        default=sorted(df['ReskillingPriority'].unique()))

fdf = df[df['DepartmentType'].isin(dept_sel) &
         df['RiskSegment'].isin(seg_sel) &
         df['ReskillingPriority'].isin(priority_sel)]

# ---------------- KPI row ----------------
c1, c2, c3, c4 = st.columns(4)
c1.metric("Headcount", f"{len(fdf):,}")
c2.metric("Avg Skill Readiness", f"{fdf['SkillReadinessScore'].mean():.1f}")
c3.metric("Skill Gap Rate", f"{fdf['SkillGapFlag'].mean()*100:.1f}%")
c4.metric("High Priority Reskill", f"{(fdf['ReskillingPriority']=='High').sum():,}")

st.divider()

# ---------------- Row 1: Dept readiness + Risk segment mix ----------------
col1, col2 = st.columns(2)

with col1:
    dept_ready = fdf.groupby('DepartmentType')['SkillReadinessScore'].mean().sort_values().reset_index()
    fig1 = px.bar(dept_ready, x='SkillReadinessScore', y='DepartmentType', orientation='h',
                  title="Avg Skill Readiness by Department", color='SkillReadinessScore',
                  color_continuous_scale='RdYlGn')
    st.plotly_chart(fig1, use_container_width=True)

with col2:
    seg_counts = fdf['RiskSegment'].value_counts().reset_index()
    seg_counts.columns = ['RiskSegment', 'Count']
    fig2 = px.pie(seg_counts, names='RiskSegment', values='Count',
                  title="Workforce Risk Segment Mix", hole=0.4)
    st.plotly_chart(fig2, use_container_width=True)

# ---------------- Row 2: Capability gap by role + priority by dept ----------------
col3, col4 = st.columns(2)

with col3:
    top_gap = gap.sort_values('CapabilityGapIndex', ascending=False).head(12)
    fig3 = px.bar(top_gap, x='CapabilityGapIndex', y='Title', orientation='h',
                  color='DepartmentType', title="Top 12 Roles by Capability Gap Index")
    fig3.update_layout(yaxis={'categoryorder': 'total ascending'})
    st.plotly_chart(fig3, use_container_width=True)

with col4:
    pri_dept = fdf.groupby(['DepartmentType', 'ReskillingPriority']).size().reset_index(name='Count')
    fig4 = px.bar(pri_dept, x='DepartmentType', y='Count', color='ReskillingPriority',
                  title="Reskilling Priority by Department",
                  color_discrete_map={'High': '#d62728', 'Medium': '#ff7f0e', 'Low': '#2ca02c'})
    st.plotly_chart(fig4, use_container_width=True)

# ---------------- Row 3: Training outcome vs skill match ----------------
col5, col6 = st.columns(2)

with col5:
    outc = fdf.groupby('Training Outcome')['SkillGapFlag'].mean().reset_index()
    outc['GapRate%'] = outc['SkillGapFlag'] * 100
    fig5 = px.bar(outc, x='Training Outcome', y='GapRate%', title="Gap Rate by Training Outcome",
                  color='GapRate%', color_continuous_scale='Reds')
    st.plotly_chart(fig5, use_container_width=True)

with col6:
    fig6 = px.scatter(fdf, x='Experience', y='SkillReadinessScore', color='RiskSegment',
                       title="Skill Readiness vs Experience", opacity=0.6)
    st.plotly_chart(fig6, use_container_width=True)

st.divider()

# ---------------- Detail table ----------------
st.subheader("Employee-Level Detail")
show_cols = ['Employee ID', 'Title', 'DepartmentType', 'RiskSegment',
             'SkillReadinessScore', 'SkillGapFlag', 'ReskillingPriority',
             'RequiredSkills', 'Training Program Name', 'Training Outcome']
st.dataframe(fdf[show_cols].sort_values('SkillReadinessScore'), use_container_width=True, height=350)

st.caption("Data is synthetic, generated for analysis demonstration purposes.")
