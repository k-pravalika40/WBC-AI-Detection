import os
import json
from datetime import datetime, timedelta
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from werkzeug.utils import secure_filename
from utils.processor import process_and_predict

app = Flask(__name__)
CORS(app)
bcrypt = Bcrypt(app)

# --- Configuration ---
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///reports.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = 'wbc-ai-secure-medical-key-2026' 
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=24)

db = SQLAlchemy(app)
jwt = JWTManager(app)

# --- Models ---
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)

class Report(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    total_cells = db.Column(db.Integer)
    summary = db.Column(db.Text) 
    disease_prediction = db.Column(db.String(500))

with app.app_context():
    db.create_all()

NORMAL_RANGES = {
    "NEUTROPHIL": (40, 70), "LYMPHOCYTE": (20, 40),
    "MONOCYTE": (2, 8), "EOSINOPHIL": (1, 4), "BASOPHIL": (0, 1)
}

# --- NEW: Clinical Diagnostic Logic ---
def get_clinical_diagnosis(summary_list):
    """
    Comprehensive clinical mapping for research publishing.
    Checks all cell types independently to capture multiple concurrent conditions.
    """
    counts = {item['cell'].upper(): item['percentage'] for item in summary_list}
    
    n = counts.get('NEUTROPHIL', 0)
    l = counts.get('LYMPHOCYTE', 0)
    m = counts.get('MONOCYTE', 0)
    e = counts.get('EOSINOPHIL', 0)
    b = counts.get('BASOPHIL', 0)

    findings = []

    # 1. Neutrophil Independent Check
    if n > 70:
        findings.append("Neutrophilia (Bacterial Infection/Inflammation)")
    elif n < 40:
        findings.append("Neutropenia (Viral/Marrow Stress)")
    
    # 2. Lymphocyte Independent Check
    if l > 45:
        findings.append("Lymphocytosis (Viral Infection)")
    elif l < 20:
        findings.append("Lymphocytopenia (Immune Stress)")
    
    # 3. Eosinophil Independent Check
    if e > 5:
        findings.append("Eosinophilia (Allergic/Parasitic Reaction)")
    elif e < 1:
        findings.append("Eosinopenia (Stress Response)")
    
    # 4. Monocyte Independent Check
    if m > 10:
        findings.append("Monocytosis (Chronic Inflammation)")
    elif m < 2:
        findings.append("Monocytopenia")
    
    # 5. Basophil Independent Check
    if b > 2:
        findings.append("Basophilia")

    # Final Output Logic
    if not findings:
        return "Normal Physiological Distribution"
    
    # Join multiple findings with a separator for the UI
    return " / ".join(findings)

# --- Auth Routes ---
@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    if User.query.filter_by(email=data['email']).first():
        return jsonify({"error": "Medical email already registered"}), 400
    hashed_pw = bcrypt.generate_password_hash(data['password']).decode('utf-8')
    new_user = User(name=data['name'], email=data['email'], password=hashed_pw)
    db.session.add(new_user)
    db.session.commit()
    return jsonify({"message": "Registration successful"}), 201

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(email=data['email']).first()
    if user and bcrypt.check_password_hash(user.password, data['password']):
        token = create_access_token(identity=str(user.id))
        return jsonify({
            "token": token, 
            "user": {"name": user.name, "email": user.email}
        }), 200
    return jsonify({"error": "Invalid medical credentials"}), 401

# --- Diagnostic Routes ---
@app.route('/batch_predict', methods=['POST'])
def batch_predict():
    if 'images' not in request.files:
        return jsonify({"error": "No images"}), 400
    
    files = request.files.getlist('images')
    counts = {key: 0 for key in NORMAL_RANGES.keys()}
    total = 0
    is_fast = len(files) > 1

    for file in files:
        if file.filename == '': continue
        path = os.path.join('uploads', secure_filename(file.filename))
        file.save(path)
        try:
            res = process_and_predict(path, fast_mode=is_fast)
            c_type = res['prediction'].upper()
            if c_type in counts:
                counts[c_type] += 1
                total += 1
        finally:
            if os.path.exists(path): os.remove(path)

    # Calculate individual cell stats
    summary = []
    for cell, count in counts.items():
        pct = (count / total) * 100 if total > 0 else 0
        low, high = NORMAL_RANGES[cell]
        status = "High" if pct > high else "Low" if pct < low else "Normal"
        summary.append({
            "cell": cell, 
            "count": count, 
            "percentage": round(pct, 1), 
            "status": status, 
            "range": f"{low}-{high}%"
        })

    # UPDATED: Use the clinical mapping logic instead of just joining strings
    pred = get_clinical_diagnosis(summary)

    # Save to database
    new_rep = Report(
        total_cells=total, 
        summary=json.dumps(summary), 
        disease_prediction=pred
    )
    db.session.add(new_rep)
    db.session.commit()

    return jsonify({
        "id": new_rep.id, 
        "summary": summary, 
        "disease_prediction": pred, 
        "total_cells": total
    })

@app.route('/history', methods=['GET'])
def get_history():
    reports = Report.query.order_by(Report.id.desc()).all()
    return jsonify([{
        "id": r.id, 
        "date": r.timestamp.strftime("%Y-%m-%d %H:%M"), 
        "disease_prediction": r.disease_prediction, 
        "summary": json.loads(r.summary)
    } for r in reports])

@app.route('/delete_report/<int:id>', methods=['DELETE'])
def delete_report(id):
    report = Report.query.get(id)
    if report:
        db.session.delete(report)
        db.session.commit()
        return jsonify({"msg": "Deleted"}), 200
    return jsonify({"error": "Not found"}), 404

if __name__ == '__main__':
    os.makedirs('uploads', exist_ok=True)
    app.run(debug=True, port=5000)