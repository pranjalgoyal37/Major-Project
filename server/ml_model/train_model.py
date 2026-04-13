import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import KFold, cross_val_predict
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from xgboost import XGBClassifier
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report
import pickle


df = pd.read_csv("Crop_recommendation.csv")


le = LabelEncoder()
df["label_encoded"] = le.fit_transform(df["label"])

# Save label encoder
with open("label_encoder.pkl", "wb") as f:
    pickle.dump(le, f)
print("✔ Saved: label_encoder.pkl")


X = df[["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]]
y = df["label_encoded"]

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)


with open("scaler.pkl", "wb") as f:
    pickle.dump(scaler, f)
print("✔ Saved: scaler.pkl")


kf = KFold(n_splits=10, shuffle=True, random_state=42)


models = {
    "RandomForest": RandomForestClassifier(n_estimators=200, random_state=42),
    "XGBoost": XGBClassifier(eval_metric="mlogloss", n_estimators=200, learning_rate=0.05),
    "SVM": SVC(kernel="rbf", probability=True)
}

results = {}


for name, model in models.items():
    print(f"⏳ Training {name}...")

    if name == "SVM":
        y_pred = cross_val_predict(model, X_scaled, y, cv=kf)
        model.fit(X_scaled, y)
    else:
        y_pred = cross_val_predict(model, X, y, cv=kf)
        model.fit(X, y)

    # Metrics
    acc = accuracy_score(y, y_pred)
    cm = confusion_matrix(y, y_pred)
    rpt = classification_report(y, y_pred, output_dict=True, target_names=le.classes_)

    results[name] = {"acc": acc, "cm": cm, "report": rpt}

    # Save Model
    pickle.dump(model, open(f"{name}_model.pkl", "wb"))
    print(f"✔ Saved: {name}_model.pkl   (Accuracy: {acc:.4f})")


fig = plt.figure(figsize=(18, 12))
fig.suptitle("Crop Classification Model Comparison Report", fontsize=20)

ax1 = plt.subplot2grid((3, 3), (0, 0))
ax2 = plt.subplot2grid((3, 3), (0, 1))
ax3 = plt.subplot2grid((3, 3), (0, 2))
ax4 = plt.subplot2grid((3, 3), (1, 0), colspan=3)
ax5 = plt.subplot2grid((3, 3), (2, 0), colspan=3)

ax_list = [ax1, ax2, ax3]


for ax, (name, res) in zip(ax_list, results.items()):
    sns.heatmap(
        res["cm"], annot=True, cmap="Blues", fmt="d", ax=ax,
        xticklabels=le.classes_, yticklabels=le.classes_
    )
    ax.set_title(f"{name} Confusion Matrix")

table_data = []
for name, res in results.items():
    rpt = res["report"]
    table_data.append([
        name,
        round(res["acc"], 4),
        round(rpt["macro avg"]["precision"], 4),
        round(rpt["macro avg"]["recall"], 4),
        round(rpt["macro avg"]["f1-score"], 4)
    ])

columns = ["Model", "Accuracy", "Precision", "Recall", "F1 Score"]

ax4.axis("off")
table = ax4.table(cellText=table_data, colLabels=columns, loc="center")
table.auto_set_font_size(False)
table.set_fontsize(12)
table.scale(1, 2)

ax5.axis("off")
ax5.text(
    0.5, 0.5,
    "Sensitivity per class is reflected in the confusion matrices.\n"
    "Higher diagonal values represent stronger classification accuracy.",
    ha="center", va="center", fontsize=14
)

plt.tight_layout(rect=[0, 0, 1, 0.95])
plt.savefig("final_report.png", dpi=300)
plt.close()

print("✔ Saved: final_report.png")
print("\n🎉 Training Complete! Models, Scaler, and Encoder Saved Successfully.\n")
