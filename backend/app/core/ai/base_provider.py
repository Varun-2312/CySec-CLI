from abc import ABC, abstractmethod
from typing import List, Dict

class BaseAIProvider(ABC):
    @abstractmethod
    def chat(self, messages: List[Dict[str,str]]) -> str:
        pass
