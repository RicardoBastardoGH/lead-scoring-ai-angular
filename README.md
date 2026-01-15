# Lead Scoring System: AI & Angular

A reference implementation for lead scoring, integrating a Machine Learning model into a production-ready user interface.

## 🎯 Objective

Bridge the gap between data science and business operations by enabling sales teams to prioritize prospects based on real-time conversion probabilities.

## 🏗️ Architecture & Stack

This monorepo is structured into three specialized layers:

| Layer        | Technologies         | Role                                                |
| :----------- | :------------------- | :-------------------------------------------------- |
| **AI**       | Python, Scikit-learn | Logistic Regression model and data preprocessing.   |
| **Backend**  | FastAPI, Docker      | RESTful microservice with Pydantic data validation. |
| **Frontend** | Angular, primeNg     | Interactive dashboard for result visualization.     |

## 🚀 Quick Start Guide

### Backend (AI & API)

1. Navigate to the folder: `cd backend`
2. Install dependencies: `pip install -r requirements.txt`
3. Generate the model: `python train.py`
4. Start service: `uvicorn main:app --reload`

### Frontend (Angular)

1. Navigate to the folder: `cd frontend`
2. Install dependencies: `npm install`
3. Start application: `ng serve`

---
