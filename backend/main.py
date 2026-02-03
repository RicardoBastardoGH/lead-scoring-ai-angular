from fastapi import FastAPI
import joblib 
import pandas as pd
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware # <--- Importante

app = FastAPI()

# Definir los orígenes permitidos (tu frontend de Angular)
origins = [
    "http://localhost:4200",
    "http://127.0.0.1:4200",
]
# Configurar el middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,            # Permite tu frontend
    allow_credentials=True,
    allow_methods=["*"],              # Permite todos los métodos (GET, POST, etc.)
    allow_headers=["*"],              # Permite todos los headers
)

# Load the trained model pipeline
model_pipeline = joblib.load('bank_model_pipeline.pkl')


class LeadInput(BaseModel):
    age: int
    job: str
    marital: str
    education: str
    balance: float
    housing: str

@app.post("/predict")
def predict(data: LeadInput):
    # Convert input data to DataFrame
    input_df = pd.DataFrame([data.dict()])
    
    # Make prediction
    prediction = model_pipeline.predict(input_df)
    probability = model_pipeline.predict_proba(input_df)
    
    # Return the prediction result
    # return {
    #     "is_lead": bool(prediction),
    #     "score": round(float(probability), 4),
    #     "recommendation": "Contactar inmediatamente" if probability > 0.7 else "Seguimiento estándar"
    # }
    return {
        "prediction": int(prediction[0]),
        "probability_no": float(probability[0][0]),
        "probability_yes": float(probability[0][1]),
        "recommendation": "Contact Now" if probability[0][1] > 0.7 else "Standard Follow-up"
    }


# postman body example
# {
#     "age": 35,
#     "job": "technician",
#     "marital": "married",
#     "education": "tertiary",
#     "balance": 1500.50,
#     "housing": "yes"
# }