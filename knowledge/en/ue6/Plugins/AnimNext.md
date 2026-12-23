# AnimNext / UAF: the animation framework after AnimBlueprint (UE6)

> Summary: AnimNext has been renamed to Unreal Animation Framework (UAF). For UAF to drive a Skeletal Mesh, set `bEnableAnimation` to false on the output mesh. Scene Graph `PlaySkeletalAnimation` also runs on UAF internally.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

Items marked "Checked in the editor" were run in the editor and PIE.

## What it does

A system that builds animation as RigVM graphs and runs them on worker threads. It is a candidate replacement for AnimBlueprint, but AnimBlueprint has not been removed.

- The old name is AnimNext. Class names are now `UUAF*`, but file names and CVars (`a.AnimNext.*`) keep the old name.
- All related plugins are Experimental and disabled by default. Enabling EntityFramework, however, enables the UAF plugins as dependencies (Checked in the editor).
- There are two runtimes. The older Traits (trait stacks) are heading for deprecation; write new nodes on the AnimNode / AnimOp side. Some features, such as motion matching, have nodes in both.

| Main assets / classes | Role |
|---|---|
| `UUAFSystem` (formerly AnimNextModule) | Entry point of execution; owns events (Initialize / PrePhysics / PostPhysics) |
| `UUAFAnimGraph` | Trait-based animation graph |
| `UUAFAnimTree` | AnimNode-based tree |
| `UUAFSharedVariables` | Shared variables |
| `UUAFComponent` | Attached to an actor; runs a System |

Besides Anim Graph and Anim Node there are integrations for Chooser, Pose Search, State Tree, Control Rig, Layering, Warping, Mass and more.

## How to use it

### Animating a character from the template

1. Enable `UAF` and `UAF Anim Graph` (plus `UAF Anim Node` for the new node system).
2. Create the basic template with the wizard (`/UAFAnimGraph/Templates/BasicCharacter/`).
3. Add a `UAF Component` to the actor and choose the System in `AssetData`. With `OutputComponent` empty it writes to the first Skeletal Mesh.
4. **Set `bEnableAnimation` to false on that Skeletal Mesh** (Checked in the editor).
5. Add animation. The template graph contains only the output node, so as is you get the reference pose. Putting a SequencePlayer on a Trait Stack and connecting it to the output made the bones move in PIE (Checked in the editor).
6. From gameplay, pass values such as speed with `SetVariable` (input variables).

You can also migrate gradually by placing an `AnimNext Graph` node in an existing AnimBlueprint (behaviour Unverified). With the CVar `a.AnimNextForceAnimBP` non-zero that node passes its input pose through, which is handy for comparison.

### From Python

- Graphs can be edited with the controller at `<asset>:EditorData.RigVMGraph_Controller` (`add_trait_by_name`, `add_link` and so on; Checked in the editor). It is an internal-facing API and may break between versions.
- The component's `SetVariable` family cannot be called from Python (Checked in the editor).

### Playing from Scene Graph Verse

From Verse you have `skeletal_animation`, `PlaySkeletalAnimation`, `easing_window` and `EaseOut` (all `@experimental`). Put the mesh and animation in a plugin with asset reflection and Scene Graph animation enabled, and each becomes a Verse class.

```verse
# fragment (MyWalk is a skeletal_animation class generated from an asset; the name is an example. Unverified)
if (Result := Entity.PlaySkeletalAnimation[MyWalk{IsLooping := true}]):
    Print("playing")
```

A call of this shape was Checked in the editor. In Standalone PIE, however, the mesh stayed in the T-pose; it played once PIE ran with a dedicated server plus client and Iris (the plugin and `net.Iris.UseIrisReplication=1`) (Checked in the editor). There is no way to author the UAF graph itself in Verse.

## How it works

`UUAFComponent` registers the System; the System's events evaluate the graph (or AnimTree) on a worker thread and write the result into the Skeletal Mesh pose. Data is exchanged with gameplay through variables, and output variables hold the values of the last completed evaluation.

When the owner is an `ACharacter` and the output is its Mesh, `bSetupCharacterMovementDependency` (default true) evaluates after CharacterMovement.

## Pitfalls

- With `bEnableAnimation` left true, UAF writes nothing and logs a warning every frame (Checked in the editor). Switching it at runtime gives a mismatched reference pose warning, so set it false from the start.
- The default `InitMethod`, `InitializeAndPauseInEditor`, evaluates once in the editor and stops. It runs in PIE (Checked in the editor).
- The SequencePlayer `LoopMode` default `Auto` follows the animation's `bLoop`. Use `ForceLoop` to repeat.
- It runs on worker threads, so do not read game-thread objects directly; copy the data into variables.
- The name-based `SetVariable` is deprecated; use the variable-reference version.
- Chooser Signature assets cannot be used with UAF.
- It is an Experimental feature with several partial rewrites in progress, so the API may change. There is no UAF-specific MCP tool.

## Related

- [Mover](Mover.md)
- [Chooser_PoseSearch](Chooser_PoseSearch.md)
- [ControlRig_IKRig](ControlRig_IKRig.md)
- [StateTree](StateTree.md)
