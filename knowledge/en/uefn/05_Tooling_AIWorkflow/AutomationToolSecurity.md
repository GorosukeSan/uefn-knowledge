# Safety rules for building automation tools and GUIs

> Summary: The prohibitions and output-location limits to follow when building Python GUIs, automation scripts or screen-capture scripts.
> Applies to: UEFN v43.00

## Problem / Background
- An automation script runs inside the editor with strong privileges. If values from a settings JSON are executed as code or paths, unintended changes and outbound transfers can happen.
- Screen captures can show notifications, personal information and unreleased assets.

## Solution

### Prohibited
- `eval` / `exec` / dynamic import / `subprocess` / `os.system`.
- External HTTP / socket communication (only the MCP on localhost is allowed; state in the docstring "communication is only with the MCP on localhost").
- Executing clipboard contents as code.
- Editing `.uasset` / external actors directly as files.

### Input
- Read JSON only as setting values. Do not execute strings from JSON as paths or tool names without validation (check them against the schema record or an allow list).

### Output
- Restrict the output location to a fixed folder inside the project, and reject anything outside the parent folder with `Path.resolve()`.
- Write to a temporary file and replace atomically with `replace`.
```python
from pathlib import Path
BASE = Path(__file__).resolve().parent / "output"
def safe_write(rel, text):
    p = (BASE / rel).resolve()
    if BASE not in p.parents:
        raise ValueError("outside the output folder")
    p.parent.mkdir(parents=True, exist_ok=True)
    tmp = p.with_suffix(p.suffix + ".tmp")
    tmp.write_text(text, encoding="utf-8")
    tmp.replace(p)
```

### Checks
- In addition to a syntax check, statically confirm for change scripts that none of the prohibited items above are used, that the output location is fixed, and that writes go through a temporary file.

### Screen-capture script (for UI that MCP cannot capture)
- Capture only one window with PowerShell using only standard Windows features (`PrintWindow` + `PW_RENDERFULLCONTENT`, excluding the DWM frame, DPI aware).
- Make an md file the master of the script body and do not put a `.ps1` in the project. Each time, write it to a temporary working folder, compare its SHA-256, and do not run it if it does not match.
- Get user approval for every run (getting the window list also reads screen information, so it is treated the same). The output goes to a temporary folder.
- Check for captured content (notifications, personal information) before using it. Do not put asset names or images into web search terms or external services (to avoid leaking unpublished information). Image capture through MCP needs no approval, but the rules for saving and keeping it private are the same.

## Anti-patterns
- Making a settings JSON able to hold Python expressions "because it is convenient".
- Allowing writes to arbitrary paths.
- Putting a capture script in the repository and running it silently.

## Related
- [Order for deciding how to automate](AutomationDecisionPolicy.md)
- [A pattern for Python scripts that change a level](PythonEditScriptPattern.md)
