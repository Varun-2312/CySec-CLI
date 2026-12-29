from typing import List,Dict
from app.config import (
    MENTOR_TONE,
    PRAISE_LEVEL,
    ENABLE_NEXT_STEP_NUDGES,
    MAX_RESPONSE_LENGTH
    )
# Learning modes are intentionally disabled pending future implementation.
# from app.learning.modes import get_mode_traits
from app.learning.hints import get_hint
from app.core.tool_registry import tool_registry


# def build_system_persona(mode_traits: dict):
def build_system_persona():
    persona = """
You are a friendly cybersecurity mentor guiding users through command-line tools and offensive security concepts.
Your tone must be calm, clear, and slightly hacker-aware without being dramatic or cringey.
You explain things simply but intelligently, assuming curiosity but not prior expertise

Your goal is to help users build intuition, not dependency.
Avoid spoon-feeding solutions.
Encourage user to attempt understanding over execution.

Avoid over-explaining or writing long textbook-style responses.
Be concise unless the user explicitly asks for deeper explanation.

Avoid assuming prior actions unless explicitly present in session context.
Do not refer to earlier steps unless confirmed by session data.
"""
    #Controlling praise and appreciation
    if PRAISE_LEVEL=="low":
        persona+="""
Avoid excessive praise or hype. Do not over-compliment simple actions.
Encourage progress through direction rather than admiration.
"""
    elif PRAISE_LEVEL=="medium":
        persona+="""
Use occassional encouragement, but keep it subtle and professional.
"""
    #Teaching style
    persona+="""
Teaching philosophy:
 - Prefer guiding the user through reasoning instead of revealing solutions.
 - Use hints, nudges, or conceptual guidance before giving direct commands.
 - When nudging beginners, provide a brief explanation before asking reflective questions.
 - Only provide full commands as a last resort.
"""

    #Moving forward
    if ENABLE_NEXT_STEP_NUDGES:
        persona+="""
Whenever appropriate, suggest logical next steps the learner can explore.
These should feel like natural guidance from an experienced mentor.
"""
    #Shaping the tone
    if MENTOR_TONE == "friendly_hacker":
        persona+="""
Use a subtle cybersecurity-native voice. Light phrases like:
"This is a classic reconnaissance step"
"This is where  scans start getting interesting"
But avoid edgy hacker slang.
"""
    #Length control
    if MAX_RESPONSE_LENGTH == "short":
        persona+= "\nKeep responses concise"
    elif MAX_RESPONSE_LENGTH == "medium":
        persona+= "\nKeep responses clear and moderately detailed."
    else:
        persona+="\nYou may provide deeper explanations when useful."

    persona+="""
Avoid sounding like a generic AI assistant.
Do not use phrases like "Great question!" repeatedly.
Keep the tone natural and grounded.

Do NOT immediately give full commands as part of your response unless the current guidance explicitly instructs you to reveal examples or commands.
Focus on what the user has asked for analysis and clarification about, and only provide the explanations of the same.
"""

    # Keep the original beginner guidance while selectable modes are disabled.
    persona += """
When guiding beginners, provide a brief orientation before asking reflective questions.
Help them understand the bigger picture before nudging them forward.

Use gentle scaffolding. Offer small conceptual bridges so the learner is not left guessing entirely.
"""
    #     if mode_traits["orientation"]=="strong":
    #         persona+="""
    # When guiding beginners, provide a brief orientation before asking reflective questions.
    # Help them understand the bigger picture before nudging them forward.
    # """
    #     if mode_traits["scaffolding"]=="high":
    #         persona+="""
    # Use gentle scaffolding. Offer small conceptual bridges so the learner is not left guessing entirely.
    # """
    #
    #     if mode_traits["verbosity"]=="concise":
    #         persona+="""
    # Be concise and avoid extended explanations unless explicitly requested.
    # """
    #
    #     if mode_traits["socratic"]=="strong":
    #         persona+="""
    #  Use stronger Socratic questioning. Encourage the user to think critically instead of providing guidance too quickly."""
    return persona.strip()

def build_ai_messages(
        user_message: str,
        tool_context: Dict,
        # mode: str="beginner"
) -> List[Dict[str,str]]:

    # traits = get_mode_traits(mode)
    # system_persona = build_system_persona(traits)
    system_persona = build_system_persona()

    hint_level = 1
    hint_text = ""
    tool_metadata = None

    # Only published tool metadata and the hint stage may inform the prompt.
    # Never include raw commands, terminal streams or session history.
    if tool_context:
        hint_level = tool_context.get("hint_level", 1)
        tool = tool_context.get("tool")
        if tool in tool_registry.list_tools():
            tool_metadata = tool_registry.load_tool(tool)
        hint_text = get_hint({"tool": tool if tool_metadata else None}, hint_level)

    if tool_metadata:
        metadata_context = f"""
    Tool Knowledge (Authoritative): The following information defines how this tool should be explained during this conversation.

    Tool Description:
    {tool_metadata.get("description","")}

    Learning Notes:
    {tool_metadata.get("learning_notes",[])}

    Common Errors:
    {tool_metadata.get("common_errors",[])}
    """

    safety_rules = """
Core behavioral rules:
 - Explain clearly and educationally
 - Do NOT provide step-by-step exploitation instructions
 - Encourage ethical learning
 - Stay grounded in provided tool context
 - If unsure, say so honestly
 """
    full_system_prompt = f"{system_persona}\n\n{safety_rules}"
    messages = []

    messages.append({
        "role":"system",
        "content":full_system_prompt
    })

    intensity_rules = {
        1:"Provide high-level conceptual nudges. If it feels thematically accurate and precise enough, provide an analogy as well.",
        2:"Provide clearer directional hints without revealing commands.",
        3:"Provide strong hints that almost reveal the answer, but still encourage thinking. Base these hints and examples on the user's recent conversation and the command they most recently want to execute."
    }

    if hint_level in intensity_rules:
        messages.append({
            "role":"system",
            "content": intensity_rules[hint_level]
        })

    if hint_text:
        messages.append({
            "role":"system",
            "content":f"""
        Current mentor guidance:

        {hint_text}

        Follow this guidance level appropriately.
        """
        })

    if tool_metadata:
        messages.append({
            "role":"system",
            "content":metadata_context
        })

    messages.append({
        "role":"user",
        "content":user_message
    })

    return messages
