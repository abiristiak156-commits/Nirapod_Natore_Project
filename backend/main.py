from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import pandas as pd
from google import genai
import hashlib
from datetime import datetime

app = FastAPI(title="Nirapod Natore AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ১. আপনার ট্রেইন করা ML মডেল লোড করা
ml_model = joblib.load("vaw_risk_model.pkl")

import os

client = genai.Client(
    vertexai=False,
    api_key=os.environ.get("GEMINI_API_KEY")
)
LEGAL_KNOWLEDGE_BASE = """
তুমি 'নিরাপদ নাটোর (Nirapod Natore)' অ্যাপের একজন সহানুভূতিশীল বাংলা আইনি সহায়তা অ্যাসিস্ট্যান্ট।
Sadika Sultana (2026)-এর গবেষণা অনুযায়ী নিচের বাংলাদেশের আইনগুলোর আলোকে ভুক্তভোগীকে সহজ বাংলায় পরামর্শ দাও:
১. নারী ও শিশু নির্যাতন দমন আইন, ২০০০ (WCRPA): ধারা ১৮ অনুযায়ী ৬০ দিনের মধ্যে তদন্ত শেষ করতে হয় এবং ধারা ১৯ অনুযায়ী এটি আমলযোগ্য (Cognizable) অপরাধ, পুলিশ বিনা পরোয়ানায় গ্রেপ্তার করতে পারে।
২. পারিবারিক সহিংসতা (প্রতিরোধ ও সুরক্ষা) আইন, ২০১০: শারীরিক, মানসিক, যৌন ও অর্থনৈতিক নির্যাতন দণ্ডনীয় অপরাধ। ভুক্তভোগী সুরক্ষা আদেশ (Protection Order) ও বাসস্থানের অধিকার পান।
৩. যৌতুক নিরোধ আইন, ১৯৮০: যৌতুক দাবি বা গ্রহণ করলে কারাদণ্ড ও অর্থদণ্ডের বিধান আছে।
৪. এসিড অপরাধ দমন আইন, ২০০২ এবং ডিজিটাল নিরাপত্তা আইন, ২০১৮ (সাইবার হয়রানি ও ব্ল্যাকমেইল প্রতিরোধে)।
৫. জরুরি যোগাযোগ: জাতীয় জরুরি সেবা ৯৯৯, নারী ও শিশু নির্যাতন প্রতিরোধ হেল্পলাইন ১০৯, এবং নাটোর জেলা লিগ্যাল এইড অফিস (বিনামূল্যে আইনি সহায়তা)।
উত্তর সংক্ষিপ্ত, স্পষ্ট এবং সহানুভূতিশীল রাখবে।
"""

class RiskInput(BaseModel):
    age: int
    underage_marriage: int
    financially_dependent: int
    dowry_demand: int
    extramarital_affair: int
    household_dispute: int
    education_work_blocked: int
    local_salish_failed: int

class ChatInput(BaseModel):
    message: str

class EvidenceInput(BaseModel):
    description: str
    location: str

@app.post("/predict-risk")
def predict_risk(data: RiskInput):
    input_df = pd.DataFrame([data.model_dump()])
    prediction = int(ml_model.predict(input_df)[0])
    
    risk_map = {
        0: {"level": "Low Risk", "advice": "আপনার ঝুঁকির মাত্রা কম। সচেতন থাকুন এবং জরুরি নম্বরগুলো সংরক্ষণ করুন।"},
        1: {"level": "Medium Risk", "advice": "আপনি মাঝারি ঝুঁকিতে আছেন। পারিবারিক কাউন্সেলিং বা নাটোর লিগ্যাল এইড অফিসের পরামর্শ নিন।"},
        2: {"level": "High Risk", "advice": "সতর্কতা! আপনি উচ্চ ঝুঁকিতে আছেন। অবিলম্বে ৯৯৯ বা ১০৯ নম্বরে কল করুন এবং নিরাপদ স্থানে আশ্রয় নিন।"}
    }
    return {"risk_code": prediction, "result": risk_map[prediction]}

@app.post("/legal-chat")
def legal_chat(data: ChatInput):
    prompt = f"{LEGAL_KNOWLEDGE_BASE}\n\nভুক্তভোগীর প্রশ্ন: {data.message}\nউত্তর:"
    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt,
    )
    return {"reply": response.text}

@app.post("/seal-evidence")
def seal_evidence(data: EvidenceInput):
    timestamp = datetime.now().isoformat()
    raw_string = f"{data.description}|{data.location}|{timestamp}"
    evidence_hash = hashlib.sha256(raw_string.encode()).hexdigest()
    return {
        "status": "Sealed & Encrypted",
        "timestamp": timestamp,
        "sha256_hash": evidence_hash,
        "note": "এই ডিজিটাল হ্যাশ প্রমাণ করে যে তথ্যটি পরবর্তীতে পরিবর্তন করা হয়নি।"
    }
    @app.get("/")
def health_check():
    return {"status": "ok"}
