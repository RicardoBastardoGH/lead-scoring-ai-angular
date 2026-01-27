import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline

# 1. Cargar datos
df = pd.read_csv('bank.csv', sep=';')

# Seleccionamos algunas columnas clave para no complicar la API al inicio
features = ['age', 'job', 'marital', 'education', 'balance', 'housing']
x = df[features]
y = df['y'].apply(lambda val: 1 if val == 'yes' else 0) # Convert 'yes/no' to 1/0

# 2. Definir preprocesamiento
# Columnas numéricas -> Escalamiento (Media 0, Desviación 1)
# Columnas categóricas -> One-Hot Encoding (Convertir texto a columnas de 0 y 1)
numeric_features = ['age', 'balance']
categorical_features = ['job', 'marital', 'education', 'housing']

preprocessor = ColumnTransformer(
    transformers=[
        ('num', StandardScaler(), numeric_features),
        ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_features)
    ])

# 3. Crear el Pipeline: Preprocesamiento + Modelo
model_pipeline = Pipeline(steps=[
    ('preprocessor', preprocessor),
    ('classifier', LogisticRegression(max_iter=1000))
])

# 4. Split data tain/test
x_train, x_test, y_train, y_test = train_test_split(x, y, test_size=0.2, random_state=42)

# 5. Entrenar el modelo
model_pipeline.fit(x_train, y_train)

# 6. Guardar el modelo entrenado
joblib.dump(model_pipeline, 'bank_model_pipeline.pkl')
print("Pipeline de entrenamiento completado y guardado.")
