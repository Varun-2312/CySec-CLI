# Learning modes are intentionally disabled pending future implementation.
# from app.config import DEFAULT_MODE
#
# VALID_MODES = ["beginner","intermediate","advanced"]
#
# def normalize_mode(mode:str)->str:
#     if not mode:
#         return DEFAULT_MODE
#     mode=mode.lower()
#     return mode if mode in VALID_MODES else DEFAULT_MODE
#
# def get_mode_traits(mode:str) -> dict:
#     mode = normalize_mode(mode)
#
#     if mode=="beginner":
#         return {
#             "scaffolding":"high",
#             "verbosity":"medium",
#             "socratic":"light",
#             "command_reveal":"rare",
#             "orientation":"strong"
#         }
#
#     if mode=="intermediate":
#         return {
#             "scaffolding":"medium",
#             "verbosity":"balanced",
#             "socratic":"moderate",
#             "command_reveal":"controlled",
#             "orientation":"moderate"
#         }
#
#     if mode == "advanced":
#         return {
#             "scaffolding":"low",
#             "verbosity":"concise",
#             "socratic":"strong",
#             "command_reveal":"on_request_only",
#             "orientation":"minimal"
#         }
