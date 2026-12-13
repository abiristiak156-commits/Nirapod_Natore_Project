⚖️ Nirapod Natore (নিরাপদ নাটোর) — AI Legal Aid & Risk Assessment System



Nirapod Natore (নিরাপদ নাটোর) is a full-stack, AI-powered legal assistance, socio-legal risk prediction, and cryptographic digital evidence preservation platform designed to empower vulnerable citizens and survivors of domestic violence in Natore, Bangladesh.
🔗 Live Progressive Web App (PWA): nirapod-natore-project.vercel.app
🔗 Interactive API Documentation (Swagger UI): nirapod-natore-project.onrender.com/docs

👨‍🎓 Developer & Academic Attribution

• System Architecture, Full-Stack & AI Development: Istiak
Department of Information and Communication Engineering (ICE), Bangladesh Army University of Engineering & Technology (BAUET)
• Domain Research & Socio-Legal Factor Reference: Inspired by empirical socio-legal research factors conducted by Sadika (Alumna, Department of Law & Justice, BAUET).

🎯 Problem Statement & Motivation

Victims of domestic violence and legal disputes in semi-urban and rural regions often face three critical barriers:
1. Lack of Immediate Legal Awareness: Difficulty understanding applicable sections under Bangladeshi law (e.g., Domestic Violence (Prevention and Protection) Act, 2010, Dowry Prohibition Act, 2018, Nari o Shishu Nirjatan Daman Ain).
2. Delayed Risk Escalation Detection: Inability to objectively assess high-risk situations before physical or severe psychological harm escalates.
3. Tampering of Digital Evidence: Screenshots, audio clips, or documents are frequently questioned in legal proceedings due to a lack of cryptographic integrity verification.
Nirapod Natore bridges Information & Communication Engineering (ICE) with Legal Tech to solve all three challenges in a single mobile-installable platform.

✨ Core System Features


1. 🧠 Machine Learning Risk Assessment Engine (/predict-risk)

• Evaluates socio-economic, behavioral, and incident-specific risk indicators derived from empirical legal research.
• Classifies cases into actionable risk tiers (Low, Moderate, High/Critical) with instant emergency intervention recommendations.

2. 🤖 Context-Aware Legal AI Advisor (/legal-chat)

• Powered by Google Gemini 2.5 Flash with domain-grounded legal prompting tailored to Bangladesh Penal & Family Laws.
• Provides clear, empathetic, and structured guidance in Bengali (বাংলা) and English, including actionable steps for filing a GD (General Diary), contacting National Helpline (999 / 109), and seeking legal aid.

3. 🔐 Cryptographic Digital Evidence Vault (/seal-evidence)

• Generates an immutable SHA-256 Cryptographic Hash alongside a UTC Timestamp for uploaded evidence files (images, documents, audio).
• Issues a verifiable digital integrity certificate to prove that evidence has not been altered since submission.

4. 📱 Progressive Web App (PWA) & 24/7 Cloud Uptime

• Installable directly on Android and iOS home screens as a lightweight native-like mobile app.
• Monitored 24/7 with automated health-check endpoints (/) via UptimeRobot and Cron-Job for zero cold-start latency.

🏗️ System Architecture & Tech Stack


Layer	Technologies Used
Frontend (PWA)
	Next.js, React, Tailwind CSS, PWA Manifest & Service Workers (Hosted on Vercel)
Backend API
	Python 3.12, FastAPI, Uvicorn, Pydantic (Hosted on Render)
AI & Machine Learning
	Google Gemini 2.5 Flash API, Scikit-Learn, NumPy
Security & Cryptography
	Python hashlib (SHA-256 Digital Fingerprinting), CORS Middleware
DevOps & Monitoring
	GitHub CI/CD, UptimeRobot, Cron-Job.org


🚀 Local Setup & Installation


1. Clone the Repository

bash
git clone https://github.com/abiristiak156-commits/Nirapod_Natore_Project.git
cd Nirapod_Natore_Project
Use code with caution.

2. Backend Setup (FastAPI)

bash
cd backend
pip install -r requirements.txt
# Set your GEMINI_API_KEY in environment variables
uvicorn main:app --reload
Use code with caution.

3. Frontend Setup (Next.js)

bash
cd frontend
npm install
npm run dev
Use code with caution.
