from fastapi import APIRouter, HTTPException
from app.core.tool_registry import tool_registry
from pydantic import BaseModel
from app.core.session_manager import session_manager
from app.core.ai.ai_router import ai_router
from app.core.prompt_builder import build_ai_messages

router = APIRouter()

@router.get("/")
def list_tools():
    return {"available_tools":tool_registry.list_tools()}

@router.get("/{tool_name}/metadata")
def get_metadata(tool_name: str):
    try:
        metadata = tool_registry.load_tool(tool_name)
        return metadata
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="Tool not found")
    except ValueError as e:
        raise HTTPException(status_code=500,detail=str(e))

@router.get("/{tool_name}/intro")
def get_intro(tool_name: str):
    try:
        metadata = tool_registry.load_tool(tool_name)
        intro = metadata.get("description","")
        return {"tool":tool_name,"intro":intro}
    except FileNotFoundError:
        raise HTTPException(status_code=404,detail="Tool not found")
    except ValueError as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/{tool_name}/run")
def run_tool(tool_name: str):
    # The portfolio build never forwards commands, even with a valid session.
    raise HTTPException(status_code=403, detail="Live execution is disabled.")


@router.post("/session/create")
def create_session():
    session_id = session_manager.create_session()
    return {"session_id":session_id}

@router.get("/session/{session_id}/interactions")
def get_session_history(session_id: str):
    return {
        "session_id":session_id,
        "history":session_manager.get_interactions(session_id)
    }

class AIChatRequest(BaseModel):
    session_id: str
    user_message: str

@router.post("/ai/chat")
def ai_chat(request: AIChatRequest):
    if not session_manager.session_exists(request.session_id):
        raise HTTPException(status_code=404, detail="Invalid session_id")
    interactions = session_manager.get_interactions(request.session_id)

    HELP_SIGNALS = [
        "stronger hint",
        "more hint",
        "help more",
        "tell me more",
        "i'm stuck",
        "can you elaborate",
        "i don't know",
        "i have no idea",
        "i'm confused",
        "this is confusing",
        "i don't understand",
        "just tell me",
        "please give the command",
        "show me example",
        "give examples",
        "how do i construct",
        "how do i write",
        "what is the syntax",
        "can you show me",
        "i don't know how to use"
    ]

    latest = interactions[-1] if interactions else {}
    msg_lower = request.user_message.lower()
    hint_level = latest.get("hint_level",1)

    if any(trigger in msg_lower for trigger in HELP_SIGNALS):
        hint_level = min(hint_level + 1, 4)

    hint_level = min(hint_level,4)
    latest["hint_level"] = hint_level

    messages = build_ai_messages(
        user_message=request.user_message,
        tool_context={"tool": latest.get("tool"), "hint_level": hint_level}
    )

    try:
        ai_response = ai_router.chat(messages)
    except Exception:
        raise HTTPException(status_code=500, detail="Mentor request failed.") from None

    return {"response":ai_response}
