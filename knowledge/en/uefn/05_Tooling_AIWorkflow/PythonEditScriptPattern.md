# A pattern for Python scripts that change a level (preview/apply, preflight, single transaction, idempotent)

> Summary: A safe structure for bulk-changing a level with in-UEFN Python (or scripts run through MCP): identify targets, resolve everything up front, apply so that one Undo reverts it, and design so that running twice does not break anything. A template for having an AI write change scripts.
> Applies to: UEFN v44.00 | Confidence: Partially verified (section 8 was checked by MCP execution on v44.00; the patterns in 1-7 come from real work up to v43.00, and no item changed on v44.00 has been found)

## Problem / Background
- Searching for targets by label changes the wrong actor when names collide or were renamed.
- If it fails after applying partway, a half-changed state remains.
- Python property names of devices change between UEFN releases (example: the same setting is `knob_teleporter_group` and `Knob_TeleporterGroup`).
- Changes not wrapped in `ScopedEditorTransaction` cannot be undone with Ctrl+Z.

## Solution

### 1. Split scripts into three roles
| Role kind | Role | Changes? |
|---|---|---|
| Check tool | A tool anyone can run at any time to inspect | No (if a change is needed, build a bulk-change script from the result) |
| Bulk-change script | A bulk change where the AI inspected the level, Verse references and external actors to decide the targets | Yes (JSON, pre-matching and Undo required) |
| Standalone tool | A tool for content authors that runs in ordinary Windows Python or inside UEFN and reads and writes through a local MCP | Yes (read-back and rollback required) |
- Move scripts no longer used to a separate folder and record "why it stopped working and the replacement" in a list.

### 2. Declare targets in JSON, keep the entry point thin
- Write targets and expected values in JSON. The entry script only loads the config and calls shared code.
- `mode: "preview"` (default) only logs planned changes; only `"apply"` changes anything.

### 3. Identifying actors: the path is the primary key
1. Search with `actor.get_path_name()`. Stop on multiple matches.
2. Only when there are 0 matches, search with `get_actor_label()`. If unique, warn "the path changed (recreated)" and use it. Error on multiple or 0.
- Changing a label does not break Verse @editable references or tags, but settings that search by label must be updated to match.

### 4. Preflight: resolve everything before changing
- Resolve all targets first. If even one is unresolved, ambiguous or double-assigned, **change nothing**.

### 5. A single transaction
```python
# Fragment (`resolved` is the list of (actor, prop, value) resolved in the preflight)
with unreal.ScopedEditorTransaction("Apply layout changes"):
    for actor, prop, value in resolved:
        actor.set_editor_property(prop, value)
unreal.log("Applied. Check the Outliner -> save -> run Validation")
```
- One Undo reverts everything. The script does not save (a human checks and saves).
- For work that could not use a transaction, state in the record "revert from the backup".

### 6. Make it idempotent
- Add a condition "change only when the value (position) is still the old one" so running twice does not shift twice.
- Make "no changes" on the second run a check item.

### 7. Resolve property names with a candidate list
```json
{ "group_property": ["knob_teleporter_group", "Knob_TeleporterGroup"],
  "none_values": ["None", "NONE", ""] }
```
- Use the first candidate for which `get_editor_property` succeeds. If none can be read, log the actual actor name, class name and the candidates tried, and report **without changing anything**. Absorb enum "None" spellings with candidates too.

```python
import unreal

def read_first_property(actor, candidates):
    """Try candidate names in order and return the first readable (name, value). None if none can be read."""
    for name in candidates:
        try:
            return name, actor.get_editor_property(name)
        except Exception:
            continue
    return None
```

### 8. Write results to a file; in MCP, return them as the script's last expression
- Write results to txt / JSON so the AI can read them.
- When run through MCP `execute_python`, on v44.00 **the value of the last expression is returned as the result** (strings as is, anything else as JSON). `print` goes to the Output Log (LogPython) and is not in the result (partially verified, v44.00). Collect the preview plan or the apply counts in a dict and put it on the last line of the script. Up to v43.x the last expression's value was not returned, and results were received via `print` / log / file.
```python
# Fragment (`MODE`, `resolved`, `unresolved` and `changed` are built by the caller)
import unreal, json          # imports at top level only (not inside functions)
report = {"mode": MODE, "resolved": len(resolved), "unresolved": unresolved, "changed": changed}
report                       # last expression = the MCP result
```
- Synchronous waits (`time.sleep` and so on) are rejected before execution. Write anything that must wait with `await` ([PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)).

## Anti-patterns
- Deciding targets by label alone.
- Applying only what was found and just logging what was not.
- Hard-coding property names so that after a UEFN update it silently does nothing.
- Saving inside the change script.

## Related
- [PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md), [UefnPythonBasics](UefnPythonBasics.md), [McpWriteVerification](McpWriteVerification.md)
