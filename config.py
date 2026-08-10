"""
Central path configuration.

All scripts resolve paths relative to the repository root, so the pipeline
runs unchanged on any machine after a clone.
"""
from pathlib import Path

# Repository root (this file lives in <root>/src/)
ROOT = Path(__file__).resolve().parent.parent

RAW_DIR       = ROOT / "Workforce-Skill-Gap-and-Readiness-Analytics" / "data" / "raw"
PROCESSED_DIR = ROOT / "Workforce-Skill-Gap-and-Readiness-Analytics" /"data" / "processed"
FIGURES_DIR   = ROOT / "figures"
OUTPUTS_DIR   = ROOT / "outputs"


# Ensure writable directories exist
for _d in (PROCESSED_DIR, FIGURES_DIR, OUTPUTS_DIR):
    _d.mkdir(parents=True, exist_ok=True)

# --- Input ---
RAW_DATA = RAW_DIR / "Cleaned_HR_Data_Analysis_new.csv"

# --- Intermediate outputs (one per pipeline stage) ---
STEP1_CLEAN    = PROCESSED_DIR / "hr_clean_step1.csv"
STEP2_TAXONOMY = PROCESSED_DIR / "hr_clean_step2.csv"
STEP3_KPI      = PROCESSED_DIR / "hr_clean_step3.csv"
STEP4_ML       = PROCESSED_DIR / "hr_clean_step4_ml.csv"
GAP_BY_ROLE    = PROCESSED_DIR / "capability_gap_by_role.csv"

# --- Reports ---
REGRESSION_RESULTS = OUTPUTS_DIR / "regression_results.txt"
