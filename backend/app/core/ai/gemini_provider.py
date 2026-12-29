import os
from google import genai
from typing import List,Dict
from .base_provider import BaseAIProvider

class GeminiProvider(BaseAIProvider):
    def __init__(self):
        api_key=os.getenv("GOOGLE_API_KEY")
        self.client = genai.Client(api_key=api_key)

    def chat(self,messages: List[Dict[str,str]]) -> str:
        prompt = self._convert_messages(messages)

        response = self.client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )
        return response.text


    def _convert_messages(self, messages: List[Dict[str,str]]) -> str:
        lines=[]
        for msg in messages:
            role = msg["role"].upper()
            content = msg["content"]
            lines.append(f"{role}:{content}")
        return "\n".join(lines)
