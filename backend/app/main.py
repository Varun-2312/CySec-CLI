from fastapi import FastAPI
from app.api import tools
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title = "AI-Powered CLI Learning Platform",
              version="0.1.0"
              )
app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:5173"],
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers = ["*"]
)

app.include_router(tools.router,prefix="/tools")

@app.get("/")
def health_check():
    return {"status":"backend is running"}
