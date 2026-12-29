import os
from .gemini_provider import GeminiProvider

class AIRouter:
    def __init__(self):
        provider = os.getenv("AI_PROVIDER","gemini").lower()

        if provider=="gemini":
            self.provider = GeminiProvider()

        else:
            raise ValueError(f"Unsupported AI provider: {provider}")

    def chat(self,messages):
        return self.provider.chat(messages)

ai_router = AIRouter()
