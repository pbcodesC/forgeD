from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.image_to_pdf import router as image_to_pdf_router

app = FastAPI(title="ForgeD Backend", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(image_to_pdf_router)


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "ForgeD backend"}
