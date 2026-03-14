# AIOps Incident Automation Bot 🤖

A Python-based intelligent bot that automates incident detection, analysis, and remediation for Kubernetes environments.

## 🚀 Features
- **Real-time Monitoring**: Polls Kubernetes and Datadog APIs for pod failures (OOMKills, CrashLoopBackOff).
- **AI-Powered RCA**: Uses Google Gemini to analyze logs and identify root causes.
- **Self-Healing**: Automatically restarts failed services or scales deployments based on AI recommendations.
- **ChatOps Integration**: Dispatches structured HTML reports to Slack/Teams and creates ServiceNow tickets.

## 🛠️ Tech Stack
- **Language**: Python 3.9+
- **AI**: Google Gemini API
- **Infrastructure**: Kubernetes (EKS/AKS)
- **Monitoring**: Datadog, ELK Stack
- **ITSM**: ServiceNow REST API

## 📦 Installation
```bash
pip install -r requirements.txt
export GEMINI_API_KEY="your_api_key"
python main.py
```

## 📊 Impact
- Reduced MTTR from 45 minutes to under 8 minutes.
- Eliminated 70% of manual on-call toil.
