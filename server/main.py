from fastapi import FastAPI
from app.routes.auth import router as auth_router
<<<<<<< HEAD
from app.routes.crop import router as crop_router
from app.routes.fertilizer import router as fertilizer_router
from app.routes.weather import router as weather_router
=======
import pickle
>>>>>>> a4eae5b (feat: Add crop recomdendation model and weather forcasting)
from app.database import init_db
from fastapi.middleware.cors import CORSMiddleware
from fastapi import Body
import numpy as np

app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "https://agrisense.in",
]



app.add_middleware(
    CORSMiddleware,
<<<<<<< HEAD
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],  
=======
    allow_origins=origins,
>>>>>>> a4eae5b (feat: Add crop recomdendation model and weather forcasting)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["Set-Cookie"],
)

@app.on_event("startup")
def load_model():
    with open("ml_model/RandomForest_model.pkl", "rb") as f:
        app.state.model = pickle.load(f)

    
    # with open("ml_model/XGBoost_model.pkl", "rb") as f:
    #     app.state.model = pickle.load(f)

    with open("ml_model/label_encoder.pkl", "rb") as f:
        app.state.label_encoder = pickle.load(f)




@app.on_event("startup")
async def start_db():
    await init_db()

<<<<<<< HEAD
app.include_router(auth_router)
app.include_router(crop_router, prefix="/api/crop", tags=["Crop Recommendation"])
app.include_router(fertilizer_router, prefix="/api/fertilizer", tags=["Fertilizer Guide"])
app.include_router(weather_router, prefix="/api/weather", tags=["Weather Forecast"])
=======

@app.post("/api/predict/crop")
async def getCrop(data:dict = Body(...)):
    # print(data);
    crop_data = [
    data["N"],
    data["P"],
    data["K"],
    data["temperature"],
    data["humidity"],   # ← MISSING FIELD (this caused the crash)
    data["ph"],
    data["rainfall"]
]
    print(crop_data)

    
    prediction = app.state.model.predict([crop_data])

 # Convert to numpy array
    arr = np.array(crop_data).reshape(1, -1)

    # Predict encoded crop
    encoded =  app.state.model.predict(arr)[0]

    crop_name =  app.state.label_encoder.inverse_transform([encoded])[0]
    
    print(crop_name)

  
    return {
        "message": "Model Train SuccessFully",
        "crop_name" : crop_name
    }


app.include_router(auth_router,)


>>>>>>> a4eae5b (feat: Add crop recomdendation model and weather forcasting)
