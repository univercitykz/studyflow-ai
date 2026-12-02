"""
StudyFlow AI — деректерді өңдеу скрипті.
Бастапқы дерек: Student Habits vs Academic Performance (Kaggle, 1000 студент).
Нәтиже: data.js (сайтқа арналған ықшам массив) және students_processed.csv.
"""
import json
import pandas as pd

RAW = "student_habits_performance_raw.csv"
df = pd.read_csv(RAW)

# 1. Сапаны тексеру: қайталанатын жолдар, бос мәндер, мән аралықтары
report = {
    "rows_raw": len(df),
    "duplicates": int(df.duplicated("student_id").sum()),
    "missing": {k: int(v) for k, v in df.isna().sum().items() if v},
}
df = df.drop_duplicates("student_id")
checks = {
    "study_hours_per_day": (0, 24), "social_media_hours": (0, 24), "netflix_hours": (0, 24),
    "sleep_hours": (0, 24), "attendance_percentage": (0, 100), "exam_score": (0, 100),
}
for col, (lo, hi) in checks.items():
    df = df[df[col].between(lo, hi)]
# Тәуліктегі сағаттар қосындысы 24-тен аспауы керек
df = df[df.study_hours_per_day + df.sleep_hours + df.social_media_hours + df.netflix_hours <= 24]
report["rows_clean"] = len(df)

# 2. Талдауға қажетсіз бағандар алынып тасталады (parental_education_level — 91 бос мән)
df = df.drop(columns=["parental_education_level", "internet_quality", "diet_quality", "extracurricular_participation", "gender"])

# 3. Жаңа көрсеткіштер
df["screen_hours"] = (df.social_media_hours + df.netflix_hours).round(1)   # экран уақыты
df["part_time_job"] = (df.part_time_job == "Yes").astype(int)

# ҚР кредиттік оқу технологиясының шкаласы: балл → GPA
def to_gpa(score):
    for lo, gpa in [(95, 4.0), (90, 3.67), (85, 3.33), (80, 3.0), (75, 2.67), (70, 2.33),
                    (65, 2.0), (60, 1.67), (55, 1.33), (50, 1.0)]:
        if score >= lo:
            return gpa
    return 0.0
df["gpa"] = df.exam_score.apply(to_gpa)

df.to_csv("students_processed.csv", index=False)

# 4. Сайтқа ықшам JS форматында экспорт
cols = ["student_id", "age", "study_hours_per_day", "sleep_hours", "social_media_hours", "netflix_hours",
        "part_time_job", "attendance_percentage", "exercise_frequency", "mental_health_rating", "exam_score", "gpa"]
rows = df[cols].values.tolist()
meta = {
    "source": "Student Habits vs Academic Performance (Kaggle)",
    "url": "https://www.kaggle.com/datasets/jayaantanaath/student-habits-vs-academic-performance",
    **report,
}
with open("data.js", "w", encoding="utf-8") as f:
    f.write("/* Өңделген деректер (process_data.py арқылы жасалған). Өрістер:\n")
    f.write("   [id, жасы, оқу, ұйқы, әлеум. желі, Netflix, жұмыс(0/1), қатысу %, спорт (күн/апта), психикалық жағдай (1–10), емтихан балы, GPA] */\n")
    f.write("const DATASET_META = " + json.dumps(meta, ensure_ascii=False) + ";\n")
    f.write("const DATASET = " + json.dumps(rows, separators=(",", ":")) + ";\n")
print(json.dumps(report, ensure_ascii=False))
