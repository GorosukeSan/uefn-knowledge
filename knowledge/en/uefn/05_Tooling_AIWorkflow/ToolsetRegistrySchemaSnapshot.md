# Save the Toolset Registry schema instead of guessing tool names and arguments

> Summary: Fetch the Toolsets' JSON Schema with MCP's entry tools (`list_toolsets` / `describe_toolsets` / `describe_tools`) or `unreal.ToolsetRegistry`, save it to a file, and write automation scripts only after reading it. Always refetch right after a UEFN update and compare with the previous version. Also covers running a Toolset from in-UEFN Python.
> Applies to: UEFN v44.00

## Problem / Background
- The lineup and arguments of Toolsets change by version. From v43.10 to v44.00, toolsets that have tools went from 62 to 97 and tools from 854 to 1429 (940 added, 365 removed, 22 with changed arguments), and the names of the main toolsets changed too (see "Map of toolsets" in [What MCP can and cannot do](McpCapabilityMatrix.md)). v44.10 grew further to 109 toolsets and 1676 tools. If an AI guesses tool names or arguments, it does not work.
- Verse fields cannot be read with Python `get_editor_property`.

## Solution

### Fetch and save the schema
- **MCP's entry tools** (v44.00):

  | Tool | Use |
  |---|---|
  | `list_toolsets` | List of toolset names and descriptions |
  | `describe_toolsets` | Pass an array of toolset names. `include_schemas` also returns the argument and return schemas |
  | `describe_tools` | Specify tools by name and get descriptions and schemas |
  | `call_tool` | Run with `{toolset_name, tool_name, arguments}` |

  - `describe_toolset` (singular) of v43.x does not exist on v44.00. Rewrite old clients and scripts.
  - You can also look up with `get_symbol` (pass a toolset name or `ToolsetName.ToolName` to get the description and signature) and `search_symbols` of the MCP toolset `PythonScriptingTools`.
- **From in-UEFN Python**:
```python
# Choose the save path yourself
import json, unreal
if unreal.ToolsetRegistry.is_available():
    schemas = json.loads(unreal.ToolsetRegistry.get_all_toolset_json_schemas())
    # save schemas to a fixed path here, via a temporary file
```
  - This is the route that was run on v43.00. The v44.10 Python API also has a function with the same name. If you are connected over MCP, the entry tools above return the schemas too. For the restrictions on where to save and how to use a temporary file, see [Safety rules for building automation tools and GUIs](AutomationToolSecurity.md).
- Save the fetched list to JSON at a fixed path (an example of your own list file; fields toolset / tool / access / args / desc). Keep the raw describe responses separately.
- Change scripts must load this JSON before implementing. If it does not exist, request fetching the catalog first.
- **Refetch on every UEFN update and output the difference from the previous version (added, removed, changed arguments) to your own notes.** grep your notes for the tool names in the difference and rewrite.
- Counting note: the response of `list_toolsets` can contain bulleted lists in the descriptions, and counting "lines starting with `- `" overcounts toolsets. Count by the number of toolsets that have tools.
- Points that change how to read it on v44.00:
  - `access` has 3 kinds: read / write / execute. execute is common for asynchronous work (build, session, PCG execution, opening and closing a project).
  - Tools whose descriptions are translated into Japanese and tools still in English are mixed (depends on the editor display language). Search by name and do not rely on the language of the description.
  - Even if a description points to another toolset (for example `SlateInspectorToolset`), that toolset may not be in the list.

### Running a Toolset from in-UEFN Python
- **v44.00**: from inside `execute_python`, call other tools with `call_tool`. Use it to chain calls that depend on an earlier result, or to narrow down a large result before returning it.
```python
# Script passed to MCP's execute_python (v44.00)
level = await call_tool("EditorToolset.LevelToolset.GetCurrentLevel")
{"level": level}   # the value of the last expression is returned
```
  - It has the same name as the entry tool `call_tool` but takes its arguments differently: pass `ToolsetName.ToolName` as one string, then each argument as `name=value`. A failed call raises an exception.
  - Calling `unreal.ToolsetRegistry.execute_tool` directly is rejected before the script runs. Read `read_me` at the start of the conversation for the other rules.
- On v43.x, `execute_tool(toolset, tool, arguments)` of the engine's bundled `toolset_registry` package can be called. Below is the form that was run on v43.x.
```python
# `path` is the path of the object to read; pass it yourself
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
- If the import fails, check that MCP Toolsets and Python Editor Scripting are enabled. They are internal modules with underscores, so check their location again after a UEFN update.
- On v43.x, inside `execute_python` you could write `r = await toolset_registry.execute_tool(<toolset>, <tool>, <dict>)` at top level, and mutating tools such as `DeviceToolset.SetDeviceProperty` also went through without deadlocking.
- The new Toolsets visible on v43.00 were `PCGToolset` / `PCGSpatialToolset`, SpatialProfiler / Insights, `animation_toolset.*` (Sequencer), `MetaSoundAuthoringToolset`, `SceneCaptureToolset`, the curve atlas, `FortPlayerToolset` and `PrefabToolset`. Of these, `animation_toolset.*` and `PrefabToolset` are no longer in the v44.00 list. Neither the v43.00 nor the v44.10 list has an IK Retargeter Toolset.
- Read Verse fields through tools (on v44.00, pass the `Script` sub-object of the component or device to `ObjectToolset.GetProperties`; see [What MCP can and cannot do](McpCapabilityMatrix.md)).
- Running a tool can make changes. Do not use it in a GUI that only displays a list.

## Anti-patterns
- Implementing with tool names from external material or old notes.
- Updating UEFN and continuing to use the schema JSON without refreshing it.
- Continuing to use a client that has the entry tool names (such as `describe_toolset`) fixed at an old version.

## Related
- [Avoiding deadlocks between in-UEFN Python and MCP](PythonMcpDeadlockAvoidance.md), [What MCP can and cannot do](McpCapabilityMatrix.md), [Safety rules for building automation tools and GUIs](AutomationToolSecurity.md)
