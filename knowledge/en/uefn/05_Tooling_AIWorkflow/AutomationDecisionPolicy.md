# Order for deciding how to automate (MCP → UEFN Python → human editor work)

> Summary: The order for deciding whether an operation is done through MCP, in-UEFN Python, or by hand. Use it as a guide when choosing how to automate.
> Applies to: UEFN v43.00 | Confidence: Partially verified (whether each individual operation is possible is in [McpCapabilityMatrix](McpCapabilityMatrix.md))

## Problem / Background
- Some operations can be done through MCP, in-UEFN Python, or by hand, and without a decided way to choose, scripts get written by guessing and break things.
- Building your own automation tool to work around a missing one hides the scope of impact and Undo.

## Solution

### Decision order
1. **Refresh the schema**: take the Toolset Registry schema record again (mandatory after a UEFN update). [ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)
2. **If MCP has a typed tool, use it** (its scope of impact is clear).
3. **Operations MCP lacks, repeated checks, bulk reads, Outliner tidying and authoring-support GUIs go to in-UEFN Python.**
4. **Before implementing**, confirm the target property in the schema / Details panel / official documents.
5. **If the behavior is unknown, measure it first with read-only Python.** Do not write change logic by guessing.
6. Values none of these can write are listed as **human editor work** and handed over. Do not build your own tool to work around it.

### Steps before and after a change
1. Check in (or set aside) to revision control (Lore / URC).
2. Run the change script (for Python, a human runs `Tools > Execute Python Script`).
3. Check the result in the Output Log with a fixed prefix (for example `[ToolName]`).
4. Check the Outliner / Details and save.
5. Pass UEFN Validation.
- Run `py_compile` and a JSON syntax check on the script itself with the Python bundled with UEFN.

## Anti-patterns
- Turning unknown behavior into a change script by guessing.
- Editing `.uasset` directly as a file right away because "MCP has no tool".
- Using Python for operations MCP can handle, which hides Undo and the scope of impact.

## Related
- [McpCapabilityMatrix](McpCapabilityMatrix.md)
- [AutomationToolSecurity](AutomationToolSecurity.md)
