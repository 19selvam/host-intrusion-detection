from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle

app = Flask(__name__)
CORS(app)

# load models
rf = pickle.load(open("models/rf_model.pkl", "rb"))
xgb = pickle.load(open("models/xgb_model.pkl", "rb"))
lgbm = pickle.load(open("models/lgbm_model.pkl", "rb"))
vectorizer = pickle.load(open("models/vectorizer.pkl", "rb"))

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    text = data["text"]
    model_name = data["model"]

    X = vectorizer.transform([text])

    if model_name == "rf":
        pred = rf.predict(X)[0]
    elif model_name == "xgb":
        pred = xgb.predict(X)[0]
    elif model_name == "lgbm":
        pred = lgbm.predict(X)[0]

    result = "Attack" if pred == 1 else "Normal"

    return jsonify({"prediction": result})

if __name__ == "__main__":
    app.run(debug=True)