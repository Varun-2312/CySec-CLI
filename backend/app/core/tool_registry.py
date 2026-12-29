import json
from pathlib import Path
from typing import Dict,Any

class ToolRegistry:
    def __init__(self):
        self.registry_path = Path(__file__).resolve().parent.parent.parent / "tool_registry"
        self.__cache: Dict[str, Dict[str, Any]] = {}

    def load_tool(self, tool_name: str) -> Dict[str,Any]:
        #Loading tool metadata from JSON.
        # Caches result after first load.

        if tool_name in self.__cache:
            return self.__cache[tool_name]
        if tool_name not in self.list_tools():
            raise FileNotFoundError("Unknown tool")
        tool_path = (self.registry_path / tool_name / "metadata.json").resolve()
        if not tool_path.is_relative_to(self.registry_path):
            raise FileNotFoundError("Unknown tool")

        if not tool_path.exists():
            raise FileNotFoundError(f"Information regarding {tool_name} not found,")

        with open(tool_path,"r",encoding="utf-8") as f:
            metadata = json.load(f)

        self.__validate_metadata(metadata)
        self.__cache[tool_name] = metadata
        return metadata

    def list_tools(self):
        return [
            folder.name
            for folder in self.registry_path.iterdir()
            if folder.is_dir()
        ]

    def __validate_metadata(self,metadata: Dict[str,Any]):
        required_keys = [
            "tool_name",
            "binary",
            "description",
            "categories",
            "flags"
        ]
        for key in required_keys:
            if key not in metadata:
                raise ValueError(f"Metadata missing required key: {key}")
            if not isinstance(metadata["flags"],dict):
                raise ValueError("Flags must be a dictionary")


tool_registry = ToolRegistry()
