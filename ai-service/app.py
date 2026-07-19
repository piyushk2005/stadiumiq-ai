import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()

from gemini_proxy import ask_gemini
from crowd_predictor import predict_density
from ticket_validator import is_valid_ticket

app = Flask(__name__)
CORS(app)  # lock this down to your Firebase Hosting domain before the demo


@app.route("/api/ask-gemini", methods=["POST"])
def ask_gemini_route():
    data = request.get_json(force=True)
    reply = ask_gemini(
        query=data.get("query", ""),
        language=data.get("language", "en"),
        app_context=data.get("appContext", {}),
    )
    return jsonify({"reply": reply})


@app.route("/api/predict-density", methods=["POST"])
def predict_density_route():
    data = request.get_json(force=True)
    result = predict_density(data.get("history", []), data.get("minutesAhead", 15))
    return jsonify({"predictedDensity": result})


@app.route("/api/validate-ticket", methods=["POST"])
def validate_ticket_route():
    data = request.get_json(force=True)
    valid = is_valid_ticket(data["ticketId"], data["signature"])
    return jsonify({"valid": valid})


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})


if __name__ == "__main__":
    # Local dev only — use `gunicorn app:app` on your deployed (Linux) target.
    app.run(port=5000, debug=True)
