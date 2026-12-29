from typing import Dict,Any,List
from app.core.tool_registry import tool_registry

class CommandBuilder:
    def build_cmd(
            self,
            tool_name: str,
            flags: Dict[str,Any],
            pos_args:List[str]=None,
            raw_args: str = ""
    ) -> Dict[str,Any]:

        metadata = tool_registry.load_tool(tool_name)
        structure = metadata.get("command_structure",[])
        binary = metadata["binary"]

        cmd_parts = []

        for component in structure:
            if component=="binary":
                cmd_parts.append(binary)

            elif component=="flags":
                for flag, value in flags.items():
                    cmd_parts.append(flag)
                    if value is not None and str(value).strip()!="":
                        cmd_parts.append(str(value))

            elif component=="pos_args":
                if pos_args:
                    for arg in pos_args:
                        if arg and str(arg).strip():
                            cmd_parts.append(str(arg).strip())

            elif component=="raw_args":
                if raw_args and raw_args.strip():
                    cmd_parts.append(raw_args.strip())

        final_command = " ".join(cmd_parts)

        return {
            "tool":tool_name,
            "command":final_command,
            "structured_flags":flags,
            "pos_args":pos_args,
            "raw_args":raw_args
        }

cmd_builder = CommandBuilder()
