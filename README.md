# Lead Scoring System: AI Integration & Angular

This repository contains a reference implementation for a customer lead scoring system. The project demonstrates the full lifecycle from training a Machine Learning model to consuming it within a productive user interface.

## 🎯 Project Objective

The goal of this development is to bridge the gap between theoretical Data Science models and functional business applications. It focuses on creating a scalable microservice that enables sales teams to prioritize efforts based on conversion probabilities calculated by the model.

## 🏗️ System Architecture

The project is structured as a monorepo to highlight the integration between layers:

- **Model Layer (Python & Scikit-learn):** Implementation of a Logistic Regression model for binary classification.
- **API Layer (FastAPI & Docker):** A microservice exposing the model via a RESTful endpoint, ensuring low latency and data validation through Pydantic.
- **Client Layer (Angular & TypeScript):** An interactive dashboard that consumes the API and presents visual results for the end user.

## 🛠️ Tech Stack

| Component                   | Technologies                                     |
| :-------------------------- | :----------------------------------------------- |
| **Artificial Intelligence** | Python 3.9+, Scikit-learn, Pandas, Joblib        |
| **Backend / MLOps**         | FastAPI, Uvicorn, Docker                         |
| **Frontend**                | Angular 16+, TypeScript, Tailwind CSS (optional) |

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

## 🧠 Engineering Decisions (Highlights)

- **Containerized Deployment:** Used **Docker** to ensure the AI execution environment is identical across development and production, avoiding the "it works on my machine" syndrome.
- **Data Consistency:** Implemented strict data structure parity between **Pydantic** models (Python) and **TypeScript** interfaces (Angular) to minimize integration errors.
- **Efficient Persistence:** The model is loaded into memory once during the server's "Cold Start," enabling near-instant predictions for every incoming request.

## 📈 Roadmap

- [ ] Implement JWT authentication for the API.
- [ ] Add support for asynchronous re-training.
- [ ] Integrate integration tests with CI/CD tools.

---

**Developed by [Ricardo Bastardo]** _Software Engineer focused on AI Systems Implementation._

---

## Vesion en Español

# Lead Scoring System: AI Integration & Angular

Este repositorio contiene una implementación de referencia de un sistema de calificación de clientes potenciales (Lead Scoring). El proyecto demuestra el flujo completo desde el entrenamiento de un modelo de Machine Learning hasta su consumo en una interfaz de usuario productiva.

## 🎯 Objetivo del Proyecto

El propósito de este desarrollo es cerrar la brecha entre los modelos teóricos de Ciencia de Datos y las aplicaciones empresariales funcionales. Se enfoca en la creación de un microservicio escalable que permite a un equipo de ventas priorizar esfuerzos basándose en la probabilidad de conversión calculada por el modelo.

## 🏗️ Arquitectura del Sistema

El proyecto está estructurado como un monorepo para facilitar la visibilidad de la integración:

- **Model Layer (Python & Scikit-learn):** Implementación de una Regresión Logística para clasificación binaria.
- **API Layer (FastAPI & Docker):** Microservicio que expone el modelo mediante un endpoint RESTful, garantizando baja latencia y validación de tipos mediante Pydantic.
- **Client Layer (Angular & TypeScript):** Dashboard interactivo que consume la API y presenta los resultados de forma visual para el usuario final.

## 🛠️ Tech Stack

| Componente                  | Tecnologías                                      |
| :-------------------------- | :----------------------------------------------- |
| **Inteligencia Artificial** | Python 3.9+, Scikit-learn, Pandas, Joblib        |
| **Backend / MLOps**         | FastAPI, Uvicorn, Docker                         |
| **Frontend**                | Angular 16+, TypeScript, Tailwind CSS (opcional) |

## 🚀 Guía de Inicio Rápido

### Backend (IA & API)

1. Navegar a la carpeta: `cd backend`
2. Instalar dependencias: `pip install -r requirements.txt`
3. Generar el modelo: `python train.py`
4. Iniciar servicio: `uvicorn main:app --reload`

### Frontend (Angular)

1. Navegar a la carpeta: `cd frontend`
2. Instalar dependencias: `npm install`
3. Iniciar aplicación: `ng serve`

---

## 🧠 Decisiones de Ingeniería (Highlights)

- **Despliegue Contenerizado:** Uso de **Docker** para asegurar que el entorno de ejecución de la IA sea idéntico en desarrollo y producción, evitando el clásico "en mi máquina funciona".
- **Consistencia de Datos:** Se implementó una paridad de estructuras de datos entre los modelos de **Pydantic** (Python) y las interfaces de **TypeScript** (Angular) para minimizar errores de integración.
- **Persistencia Eficiente:** El modelo se carga en memoria una sola vez al inicio del servidor (Cold Start), permitiendo predicciones casi instantáneas en cada petición.

## 📈 Roadmap

- [ ] Implementar autenticación JWT para la API.
- [ ] Agregar soporte para re-entrenamiento asíncrono.
- [ ] Integrar pruebas de integración con herramientas de CI/CD.

---

**Desarrollado por [Ricardo Bastardo]** _Ingeniero de Software con enfoque en implementación de Sistemas de IA._
