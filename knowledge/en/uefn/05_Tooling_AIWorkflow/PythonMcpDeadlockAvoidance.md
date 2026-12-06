# Avoiding deadlocks between in-UEFN Python and MCP (running a Tkinter GUI)

> Summary: Both the MCP server and in-UEFN Python run on the editor's main thread. Calling MCP's HTTP endpoint synchronously from inside UEFN, or running Tk's `mainloop()`, freezes the editor and MCP. Use this when running a GUI tool inside UEFN. On v44.00, `execute_python` rejects synchronous waits (`time.sleep`, `subprocess.run`, `requests.get`, ...) before running, so write waits with `await` in scripts run through MCP.
> Applies to: UEFN v44.00 | Confidence: Partially verified (rejection of synchronous waits and top-level await were checked by MCP execution on v44.00; the Tk approach was measured once on v43.00)

## Problem / Background
- The MCP server responds on the editor's main thread. If a script on the main thread (`py` / Execute Python Script) waits synchronously for an MCP response, the side that must respond cannot run, so it always fails.
- Tk's `mainloop()` occupies the main thread -> the editor freezes and MCP returns `socket_send_failure`.
- Touching Tk from another thread crashes.
- What freezes is the shape "the main thread waits synchronously for its own response". If you `await` the tool call as a coroutine, the editor tick keeps advancing, so it does not freeze.
- The description of `BuildAll` on v44.00 also says to await the result from Python, and that busy-waiting stops the tick the build runs on.

## Solution

### 0. Wait with await inside MCP's execute_python
- `execute_python` on v44.00 **rejects synchronous waits before running**, such as `time.sleep`, `subprocess.run` and `requests.get` (Partially verified (v44.00 MCP)). `await` can be used at top level. For work that must wait (builds, PCG generation, sessions), `await` the tool result.
- To call other tools use `call_tool` (from the toolset description; see `read_me` for the syntax). On v43.x you could write `r = await toolset_registry.execute_tool(...)` at top level and calling mutating tools did not deadlock. Whether `toolset_registry` is usable on v44.00 is Unverified (v44.00), and there is no record that the form below works as is (a `NameError` occurred in some runs).

```python
# fragment, unverified (v44.00)
# Await a tool result at the top level of MCP's execute_python (the form used on v43.x; unverified on v44.00)
import toolset_registry   # at top level (not inside a function)
r = await toolset_registry.execute_tool("<toolset>", "<tool name>", {})
r  # the last expression becomes the MCP result
```

- For scripts a human runs with `py` / Execute Python Script, put the coroutine on the editor's event loop with `asyncio.run_coroutine_threadsafe` ([ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md); measured on v43.x).
- Do not use the form that hits HTTP (`urllib` to `127.0.0.1:8000/mcp`) synchronously from inside UEFN (1 below are the approach for running a GUI or HTTP client inside UEFN).

### 1. Running Tk inside UEFN (MCP calls on a separate thread, results to the UI through a queue, `root.update()` on the slate post tick instead of mainloop)
The form that was run once on v43.00. Only the existence of `register_slate_pre/post_tick_callback` was confirmed in UEFN; whether `parent_external_window_to_slate` and `unregister_slate_post_tick_callback` exist in UEFN is Unverified (run only once on v43.00).

```python
# Fragment (`show` is your own function that displays a result)
import queue, threading, tkinter as tk
try:
    import unreal
except ImportError:
    unreal = None

root = tk.Tk()
results = queue.Queue()

def run_bg(fn, *args):           # read values on the UI thread, then pass them
    threading.Thread(target=lambda: results.put(fn(*args)), daemon=True).start()

def drain():
    while not results.empty():
        show(results.get())      # Tk operations only here (UI thread)
    root.after(100, drain)

if unreal:
    def tick(_dt):
        try:
            root.update()
        except tk.TclError:      # tick after the window was closed
            unreal.unregister_slate_post_tick_callback(handle)
    handle = unreal.register_slate_post_tick_callback(tick)
    try:
        unreal.parent_external_window_to_slate(root.winfo_id())   # continue even if it fails
    except Exception:
        pass
    def on_close():
        unreal.unregister_slate_post_tick_callback(handle)
        root.destroy()
    root.protocol("WM_DELETE_WINDOW", on_close)
    drain()
else:
    drain()
    root.mainloop()               # in ordinary Windows Python, this branch
```
- Read UI values such as `Entry.get()` on the main thread before starting the work and pass them to the worker.
- Do not call `root.after` or Tk widget operations directly from a worker (go through the queue).
- Always unregister the tick callback when closing.
- The same code also runs in ordinary Windows Python (outside UEFN), so a tool that uses only MCP can support both environments.

## Anti-patterns
- Calling MCP synchronously with `urllib` from in-UEFN Python (to just call a tool, await it inside `execute_python`).
- Writing a `time.sleep` busy-wait in a script run through MCP (rejected on v44.00; it also stops ticks such as the build).
- `root.mainloop()` inside UEFN.
- Reading Tk values on a worker thread.

## Related
- [PythonEditScriptPattern](PythonEditScriptPattern.md), [ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md), [UefnPythonBasics](UefnPythonBasics.md)
