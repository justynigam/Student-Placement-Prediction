import numpy as np
from flask import Flask , request , jsonify
from flask_cors import CORS
import joblib
from flask_cors.core import probably_regex

app = Flask(__name__)
CORS(app)

model = joblib.load('models/model.pkl')
scaler = joblib.load('models/scaler.pkl')

@app.route("/")
def home():
    return jsonify({
        "message": "Student Placement Prediction API is Running"
    })

@app.route("/predict" , methods=['POST'])
def predict():

    try:
        data = request.get_json()
        features = np.array([[
            data["IQ"],
            data["Prev_Sem_Result"],
            data["CGPA"],
            data["Academic_Performance"],
            data["Internship_Experience"],
            data["Extra_Curricular_Score"],
            data["Communication_Skills"],
            data["Projects_Completed"]
        ]])

        prediction = model.predict(features)[0]

        probability = model.predict_proba(features)[0]

        confidence = round(float(max(probability)) * 100, 2)

        result = "Placed" if prediction == 1 else "Not Placed"

        return jsonify({
            "prediction": result,
            "confidence": confidence
        })
    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 400
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)