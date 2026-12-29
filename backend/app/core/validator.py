from app.core.tool_registry import tool_registry

FORBIDDEN = [
    ";",
    "&&",
    "||",
    "|",
    "`",
    "$("
]

def validate_command(tool_name:str, cmd:str):
    metadata = tool_registry.load_tool(tool_name)

    binary = metadata["binary"]

    if not cmd.strip().startswith(binary):
        return False, "Invalid tool."

    for token in FORBIDDEN:
        if token in cmd:
            return False,"Forbidden shell operator used."

    return True, None
