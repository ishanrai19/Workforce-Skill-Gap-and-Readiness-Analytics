"""
Run the full analysis pipeline end to end.

Usage:
    python src/run_pipeline.py
"""
import subprocess
import sys
from pathlib import Path

SRC = Path(__file__).resolve().parent

STAGES = [
    ("step1_clean.py",      "Cleaning and standardising raw data"),
    ("step2_taxonomy.py",   "Building skill taxonomy and gap flags"),
    ("step3_kpi.py",        "Constructing readiness and capability KPIs"),
    ("step4_regression.py", "Running regression driver analysis"),
    ("step5_ml.py",         "Clustering segments and classifying gap risk"),
    ("step6_eda.py",        "Generating EDA figures"),
]


def main():
    for script, description in STAGES:
        print(f"\n{'=' * 70}\n{description}\n  -> {script}\n{'=' * 70}")
        result = subprocess.run([sys.executable, str(SRC / script)])
        if result.returncode != 0:
            print(f"\nPipeline halted: {script} exited with code {result.returncode}")
            sys.exit(result.returncode)

    print(f"\n{'=' * 70}\nPipeline complete.")
    print("  Processed data -> data/processed/")
    print("  Figures        -> figures/")
    print("  Model output   -> outputs/")
    print("\nLaunch the dashboard with:  streamlit run app.py")
    print("=" * 70)


if __name__ == "__main__":
    main()
