# ⚖️ Nirapod Natore (নিরাপদ নাটোর) — AI Legal Aid & Risk Assessment System

[![Live Web App](https://shields.io)](https://vercel.app)
[![Backend API](https://shields.io)](https://onrender.com)

**Nirapod Natore (নিরাপদ নাটোর)** is a full-stack, AI-powered legal assistance, socio-legal risk prediction, and cryptographic digital evidence preservation platform designed to empower vulnerable citizens and survivors of domestic violence in Natore, Bangladesh.

🔗 **Live Progressive Web App (PWA):** [nirapod-natore-project.vercel.app](https://vercel.app)  
🔗 **Interactive API Documentation (Swagger UI):** [https://onrender.com](https://onrender.com)

---

## 👨‍🎓 Developer & Academic Attribution
* **System Architecture, Full-Stack & AI Development:** **Istiak**  
  *Department of Information and Communication Engineering (ICE), Bangladesh Army University of Engineering & Technology (BAUET)*
* **Domain Research & Socio-Legal Factor Reference:** Inspired by empirical socio-legal research factors conducted by **Sadika** *(Alumna, Department of Law & Justice, BAUET)*.

---

## ✨ Core System Features
1. **🧠 Machine Learning Risk Assessment Engine (`/predict-risk`):** Evaluates socio-economic and behavioral indicators to classify cases into actionable risk tiers (**Low**, **Moderate**, **High/Critical**).
2. **🤖 Context-Aware Legal AI Advisor (`/legal-chat`):** Powered by **Google Gemini 2.5 Flash** tailored to **Bangladesh Penal & Family Laws**, providing structured legal guidance in **Bengali (বাংলা)** and **English**.
3. **🔐 Cryptographic Digital Evidence Vault (`/seal-evidence`):** Generates an immutable **SHA-256 Cryptographic Hash** with a **UTC Timestamp** to prove digital evidence integrity.
4. **📱 Progressive Web App (PWA):** Installable directly on mobile home screens with 24/7 automated cloud uptime monitoring.

---

## 🏗️ System Architecture & Tech Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend (PWA)** | Next.js, React, Tailwind CSS, PWA Manifest (Hosted on **Vercel**) |
| **Backend API** | Python 3.12, FastAPI, Uvicorn, Pydantic (Hosted on **Render**) |
| **AI & Machine Learning** | Google Gemini 2.5 Flash API, Scikit-Learn, NumPy |
| **Security & DevOps** | Python `hashlib` (SHA-256), GitHub CI/CD, UptimeRobot, Cron-Job |

---

## 🚀 Local Setup & Installation

```bash
# 1. Clone the repository
git clone https://github.com
cd Nirapod_Natore_Project

# 2. Backend Setup (FastAPI)
cd backend
pip install -r requirements.txt
uvicorn main:app --reload

# 3. Frontend Setup (Next.js)
cd frontend
npm install
npm run dev
```
