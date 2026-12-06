# Save the Toolset Registry schema instead of guessing tool names and arguments

> Summary: Fetch the Toolsets' JSON Schema with MCP's entry tools (`list_toolsets` / `describe_toolsets` / `describe_tools`) or `unreal.ToolsetRegistry`, save it to a file, and write automation scripts only after reading it. Always refetch right after a UEFN update and compare with the previous version. Also covers running a Toolset from in-UEFN Python.
> Applies to: UEFN v44.00 | Confidence: Partially verified (checked with MCP's entry tools and execute_python on v44.00; running a Toolset from Python was measured on v43.00 and is Unverified on v44.00)

## Problem / Background
- The lineup and arguments of Toolsets change by version. From v43.10 to v44.00, toolsets that have tools went from 62 to 97 and tools from 854 to 1429 (940 added, 365 removed, 22 with changed arguments), and the names of the main toolsets changed too (see "map of toolsets" in [McpCapabilityMatrix](McpCapabilityMatrix.md)). If an AI guesses tool names or arguments, it does not work.
- Verse fields cannot be read with Python `get_editor_property`.

## Solution

### Fetch and save the schema
- **MCP's entry tools** (v44.00, Partially verified (v44.00 MCP)):

  | Tool | Use |
  |---|---|
  | `list_toolsets` | List of toolset names and descriptions |
  | `describe_toolsets` | Pass an array of toolset names. `include_schemas` also returns the argument and return schemas |
  | `describe_tools` | Specify tools by name and get descriptions and schemas |
  | `call_tool` | Run with `{toolset_name, tool_name, arguments}` |

  - `describe_toolset` (singular) of v43.x does not exist on v44.00. Rewrite old clients and scripts.
  - In the editor you can also look up with `PythonScriptingTools.get_symbol` (pass a toolset and tool name to get the description and signature) / `search_symbols`.
- **From in-UEFN Python**:
```python
# fragment (choose the save path yourself)
import json, unreal
if unreal.ToolsetRegistry.is_available():
    schemas = json.loads(unreal.ToolsetRegistry.get_all_toolset_json_schemas())
    # save to a fixed path via a temporary file (for the restrictions on where to save, see [AutomationToolSecurity](AutomationToolSecurity.md))
```
  - A route confirmed on v43.00. Whether the same function remains on v44.00 is Unverified (v44.00) (the v44.00 record was taken with MCP's entry tools).
- Save the fetched list to JSON at a fixed path (an example of your own list file; fields toolset / tool / access / args / desc). Keep the raw describe responses separately.
- Change scripts must load this JSON before implementing. If it does not exist, request fetching the catalog first.
- **Refetch on every UEFN update and output the difference from the previous version (added, removed, changed arguments) to your own notes.** grep your notes for the tool names in the difference and rewrite.
- Counting note: the response of `list_toolsets` can contain bulleted lists in the descriptions, and counting "lines starting with `- `" overcounts toolsets. Count by the number of toolsets that have tools.
- Points that change how to read it on v44.00:
  - `access` has 3 kinds: read / write / execute. execute is common for asynchronous work (build, session, PCG execution, opening and closing a project).
  - Tools whose descriptions are translated into Japanese and tools still in English are mixed (depends on the editor display language). Search by name and do not rely on the language of the description.
  - Even if a description points to another toolset (for example `SlateInspectorToolset`), that toolset may not be in the list.

### Running a Toolset from in-UEFN Python
- **v44.00**: from inside `execute_python`, call other tools with `call_tool` (from the `PythonScriptingTools` description; the use is "chain dependent calls and narrow down before returning large results"). Check the details of the syntax by reading `read_me` at the start of the conversation (description only; calling call_tool from Python has not yet been confirmed on v44.00).
- On v43.x, `execute_tool(toolset, tool, arguments)` of the engine's bundled `toolset_registry` package could be called (Partially verified (v43.00 editor)). Whether it is usable on v44.00 is Unverified (v44.00).
```python
# fragment (`path` is the path of the object to read; pass it yourself)
# The form confirmed on v43.x (for scripts a human runs with py)
import asyncio, unreal
from toolset_registry._registry_interface import execute_tool
from toolset_registry._asyncio.editor_event_loop_manager import EditorEventLoopManager

async def read_props(obj_path):
    result = await execute_tool(
        "EditorToolset.ObjectToolset", "ListProperties",
        {"instance": {"refPath": obj_path}})               # arguments are a dict
    value = result.get("returnValue") if isinstance(result, dict) else result
    unreal.log(f"[Tool] {value}")                        # output results to the log / a file

asyncio.run_coroutine_threadsafe(read_props(path), EditorEventLoopManager.get_or_create_loop())
```
- If the import fails, check that MCP Toolsets and Python Editor Scripting are enabled. They are internal modules with underscores, so their location can change with UEFN updates.
- On v43.x, inside `execute_python` you could write `r = await toolset_registry.execute_tool(<toolset>, <tool>, <dict>)` at top level, and mutating tools such as `DeviceToolset.SetDeviceProperty` also went through without deadlocking.
- The new Toolsets visible on v43.00 were `PCGToolset` / `PCGSpatialToolset`, SpatialProfiler / Insights, `animation_toolset.*` (Sequencer), `MetaSoundAuthoringToolset`, `SceneCaptureToolset`, the curve atlas, `FortPlayerToolset` and `PrefabToolset`. No Toolset naming an IK Retargeter was found.
- Read Verse fields through tools (on v44.00, pass the `Script` sub-object of the component or device to `ObjectToolset.GetProperties`; see [McpCapabilityMatrix](McpCapabilityMatrix.md)).
- Running a tool can make changes. Do not use it in a GUI that only displays a list.

## Anti-patterns
- Implementing with tool names from external material or old notes.
- Updating UEFN and continuing to use the schema JSON without refreshing it.
- Continuing to use a client that has the entry tool names (such as `describe_toolset`) fixed at an old version.

## Related
- [PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md), [McpCapabilityMatrix](McpCapabilityMatrix.md), [AutomationToolSecurity](AutomationToolSecurity.md)
