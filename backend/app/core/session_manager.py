from typing import Dict,List,Any
from uuid import uuid4
from collections import deque

class SessionManager:
    def __init__(self,max_history: int=10):
        self.sessions: Dict[str,deque]={}
        self.max_history = max_history

    def create_session(self) -> str:
        session_id = str(uuid4())
        self.sessions[session_id] = deque(maxlen=self.max_history)
        return session_id

    def add_interaction(self,session_id: str, data: Dict[str,Any]):
        if session_id not in self.sessions:
            raise ValueError("Session ID is invalid")
        self.sessions[session_id].append(data)

    def get_interactions(self, session_id: str) -> List[Dict[str,Any]]:
        return list(self.sessions.get(session_id,[]))

    def session_exists(self, session_id: str)->bool:
        return session_id in self.sessions
session_manager = SessionManager()
