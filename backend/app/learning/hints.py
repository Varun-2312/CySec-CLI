from typing import Dict
from app.core.tool_registry import tool_registry

GENERIC_HINT_LADDER = {
    "level_1":"Think about what information you have and what is still missing.",
    "level_2":"Consider the next logical step in understanding the target better.",
    "level_3":"Try narrowing down what specific insight you're trying to gain next.",
    "reveal_instruction":"Provide one or more complete example commands relevant to the user's current learning objective."
}

def build_hint_ladder(context: Dict) -> Dict:
    tool = context.get("tool")

    if not tool:
        return GENERIC_HINT_LADDER

    try:
        metadata = tool_registry.load_tool(tool)

        if "hint_ladder" in metadata:
            return metadata["hint_ladder"]

    except Exception:
        pass

    return GENERIC_HINT_LADDER

def get_hint(context: Dict, hint_level:int)->str:
    ladder = build_hint_ladder(context)

    if hint_level==1:
        return ladder.get("level_1",GENERIC_HINT_LADDER["level_1"])

    if hint_level==2:
        return ladder.get("level_2",GENERIC_HINT_LADDER["level_2"])

    if hint_level==3:
        return ladder.get("level_3",GENERIC_HINT_LADDER["level_3"])

    return ladder.get("reveal_instruction",GENERIC_HINT_LADDER["reveal_instruction"])
