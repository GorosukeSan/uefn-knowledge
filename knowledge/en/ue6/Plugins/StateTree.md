# StateTree: how the hierarchical state machine works, and building it from Python

> Summary: StateTree is a hierarchical state machine. When a leaf with no completion transition finishes, selection restarts from the root, and events are discarded after transition processing. Python can create assets, states, tasks and transitions.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does
States are arranged in a tree and switched by conditions and transitions. Used for AI, gimmicks such as doors, and Mass entities.

| Plugin | Contents |
|---|---|
| StateTree | Core and editor |
| GameplayStateTree | `UStateTreeComponent` / AI component, Move To and other tasks (disabled by default) |
| StateTreeToolset | AI tools (Experimental, editor only, disabled by default) |

The **schema** decides where it runs and which nodes are allowed: Component (for actors), AI Component (also has `AIController`; Move To is only here), Mass Behavior (for Mass entities; Blueprint nodes appear unsupported).

| Part | Role |
|---|---|
| State | A state; may have children or link to another asset |
| Task | Runs while the state is active; its return value completes the state |
| Condition / Consideration | Whether a state can be entered / utility score |
| Global Task / Evaluator | Runs for the whole tree |
| Transition | Moves on completion, tick, event or delegate |
| Property Binding | Connects node inputs and outputs |

## How to use it
### Built-in nodes
Delay, Debug Text, running another tree in parallel, Move To, environment query, comparisons of numbers, tags and objects, and property functions for arithmetic or actor location.

### Creating an asset from Python (Checked in the editor)
```python
import unreal

factory = unreal.StateTreeFactory()
factory.set_editor_property("state_tree_schema_class", unreal.StateTreeComponentSchema)
tree = unreal.AssetToolsHelpers.get_asset_tools().create_asset(
    "ST_Door", "/Game/AI", unreal.StateTree, factory)

editor_data = unreal.StateTreeEditorData.get_editor_data(tree)
root = editor_data.sub_trees[0]
closed = root.add_child_state("Closed", unreal.StateTreeStateType.STATE)

delay = unreal.find_object(None, "/Script/StateTreeModule.StateTreeDelayTask")
closed.add_task(delay)

result = unreal.get_editor_subsystem(unreal.StateTreeEditingSubsystem).compile_with_result(tree)
```
(Unverified as a script; the individual calls are `Checked in the editor`.)

- Built-in tasks and conditions are not exposed as `unreal.` types; get the ScriptStruct with `find_object`.
- Read task values with `get_node_instance_data`, change them and call `set_node_instance_data`.
- Transitions cannot be written with `set_editor_property`. Write them with `import_text` and put them in `transitions`.
- The MCP toolset edits states and compiles. It has no tools to create assets, transitions or bindings.

### Points for C++ tasks
The `Category` of instance data UPROPERTYs decides the role.
- `Input`: must be bound; leaving it unbound is a compile error.
- `Output`: an output.
- `Context`: connected automatically by type to the schema context.
- Anything else: a constant or an optional binding.

For asynchronous completion keep `MakeWeakExecutionContext()` and call `FinishTask` from the callback.

## How it works
- A tick updates tasks, then processes transitions. Reselection runs at most 5 times per tick.
- Transitions are evaluated by priority, and within a tick from leaf to root. Completion transitions are searched upward from the completed state.
- State selection can try children in order (default), at random, highest utility, weighted by utility, follow transitions and so on.
- With the Component schema, tick throttling (sleep) is on by default.

Checked in PIE (`Checked in the editor`): two states alternated using Delay and completion transitions. In a PIE client setup it started and ran on both server and client. After `stop_logic` the status is `Unset`.

## Pitfalls
- **A completed leaf without a completion transition reselects from the root.** If nothing can be selected the tree stops with Failed.
- **Events are discarded after transition processing**; they do not last to the next tick. The queue holds 64.
- `StateCompleted` is not called when a conditional transition leaves the state. Put cleanup in `ExitState`.
- Condition node instance data is shared; do not modify it.
- Delayed transitions are at most 25 seconds and cannot be used on completion transitions.
- `SetStateTree` is ignored while running. Call `StopLogic` first.
- If external value changes take effect late, send an event or deny scheduled ticking.
- Python cannot read the current state names. Set the `LogStateTree` log to `Log` to see Enter / Exit (`Checked in the editor`).

No new 6.0 deprecations were found in StateTree's public headers. Older behaviour can be restored with CVars (`StateTree.TickGlobalNodesFollowingTreeHierarchy`, `StateTree.GlobalTasksCompleteOwningFrame`, `StateTree.SelectState.*`).

## Related
- [SmartObjects](SmartObjects.md)
- [Mass](Mass.md)
- [GameplayAbilities](GameplayAbilities.md)
