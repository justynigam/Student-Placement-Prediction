import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

# ===============================
# Load Dataset
# ===============================

df = pd.read_csv("placement.csv")

print("Dataset Loaded Successfully\n")
print(df.head())

# ===============================
# Remove Unnecessary Columns
# ===============================

if "College_ID" in df.columns: 
    df.drop("College_ID", axis=1, inplace=True)

# ===============================
# Handle Missing Values
# ===============================

# Numeric columns
numeric_columns = df.select_dtypes(include=["int64", "float64"]).columns

for col in numeric_columns:
    df[col].fillna(df[col].median(), inplace=True)

# Internship Experience
if "Internship_Experience" in df.columns:
    df["Internship_Experience"].fillna("No", inplace=True)

# ===============================
# Encode Categorical Columns
# ===============================

if "Internship_Experience" in df.columns:
    df["Internship_Experience"] = df["Internship_Experience"].map({
        "Yes": 1,
        "No": 0
    })

# ===============================
# Features & Target
# ===============================

X = df.drop("Placement", axis=1)

y = df["Placement"]

print("\nFeatures Used:")
print(list(X.columns))

# ===============================
# Train Test Split
# ===============================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# ===============================
# Feature Scaling
# ===============================

scaler = StandardScaler()

X_train_scaled = scaler.fit_transform(X_train)

X_test_scaled = scaler.transform(X_test)

# ===============================
# Train Random Forest
# ===============================

model = RandomForestClassifier(
    n_estimators=200,
    random_state=42
)

model.fit(X_train_scaled, y_train)

# ===============================
# Prediction
# ===============================

predictions = model.predict(X_test_scaled)

# ===============================
# Evaluation
# ===============================

accuracy = accuracy_score(y_test, predictions)

print("\n==============================")
print("MODEL EVALUATION")
print("==============================")

print(f"\nAccuracy : {accuracy*100:.2f}%\n")

print("Classification Report\n")

print(classification_report(y_test, predictions))

print("Confusion Matrix\n")

print(confusion_matrix(y_test, predictions))

# ===============================
# Feature Importance
# ===============================

importance = pd.DataFrame({
    "Feature": X.columns,
    "Importance": model.feature_importances_
})

importance = importance.sort_values(
    by="Importance",
    ascending=False
)

print("\nFeature Importance\n")

print(importance)

# ===============================
# Save Model
# ===============================

joblib.dump(model, "model.pkl")

joblib.dump(scaler, "scaler.pkl")

print("\nModel Saved Successfully!")

print("model.pkl")

print("scaler.pkl")