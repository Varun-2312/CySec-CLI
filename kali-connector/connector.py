from fastapi import FastAPI, HTTPException

app = FastAPI(title="Kali Execution Service")


@app.get("/")
def health():
    return {"status": "Live execution is disabled."}


@app.post("/run")
def execute_cmd():
    # No shell, command forwarding or runtime override in this release.
    raise HTTPException(status_code=403, detail="Live execution is disabled.")
