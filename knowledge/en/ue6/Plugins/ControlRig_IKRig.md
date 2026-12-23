# Control Rig / IK Rig / IK Retargeter: creating and editing from script (UE6)

> Summary: New Control Rigs in UE6 are non-Blueprint assets (`ControlRigRuntimeAsset`) by default. A rig created from Python starts with an empty graph, and a Retargeter has no ops until you call `add_default_ops()`. The old IK Retargeter settings API has been replaced by ops.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

Items marked "Checked in the editor" were verified by running Python in the editor.

## What it does

- Control Rig: a rig driven by RigVM node graphs. A Modular Rig connects parts (modules) into one rig
- IK Rig: an asset adding goals and solvers (Full Body IK, Limb IK, Pole Solver, Body Mover, Set Transform, Stretch Limb) to a skeleton
- IK Retargeter: moves animation to another skeleton; the processing is a stack of ops

Control Rig, IK Rig and RigVM are released and enabled by default. Control Rig Modules, Spline and Physics are Beta and enabled by default.

## How to use it

### Creating a Control Rig asset

The example below is our own (Unverified as written; the calls were Checked in the editor).

```python
import unreal

runtime = unreal.ControlRigAssetFactory.create_new_control_rig_asset("/Game/Rig/CR_Sample")
editor_asset = runtime.get_editor_asset()          # edit through this
controller = editor_asset.get_controller()

# A brand new graph is empty, so add the Forwards Solve node yourself
controller.add_unit_node_from_struct_path(
    "/Script/ControlRig.RigUnit_BeginExecution", "Execute",
    unreal.Vector2D(0.0, 0.0), "BeginExecution")
editor_asset.recompile_vm()
```

Edit the hierarchy with `add_bone`, `add_null`, `add_control`, `import_bones_from_asset` and so on from `get_hierarchy_controller()`. Many of these have an argument that prints the equivalent Python command.

The legacy `ControlRigBlueprint` can still be created by passing `ControlRigBlueprintFactory` (Checked in the editor). The types differ, so scripts should be aware of which one they use.

### Control Rig events

| Event | Purpose |
|---|---|
| Construction / PostConstruction | Build the hierarchy |
| Forwards Solve (with Pre / Post) | Normal evaluation (controls to bones) |
| Backwards Solve | Inverse (bones to controls); needed for baking and layered CR |
| Interaction | Only while manipulating in the viewport |

### IK Rig and Retargeter

1. Create an IK Rig with `IKRigDefinitionFactory`, then call `set_skeletal_mesh`, `apply_auto_generated_retarget_definition` and `apply_auto_fbik` on `IKRigController`. For a humanoid this filled in chains and goals (Checked in the editor).
2. Create a Retargeter with `IKRetargetFactory` and set source and target with `set_ik_rig` on `IKRetargeterController`.
3. Call `add_default_ops()`. It adds Pelvis Motion, FK Chains, Run IK Rig, Root Motion and Remap Curves in that order (Checked in the editor).
4. Check with `validate_retargeter()`.
5. For batch conversion use `IKRetargetBatchOperation.run_batch_retarget`. Pass `assets_to_retarget` as an array of `AssetData` (passing assets is a type error; Checked in the editor).

To compute poses without changing assets use `IKRetargetEvaluationSubsystem` (Experimental, callable from Python).

### Using them at runtime

The Control Rig / IK Rig / Retarget Pose From Mesh nodes in AnimBlueprint, and `ControlRigComponent` and `IKRigComponent` on actors. Nodes for UAF graphs are in the plugins covered in [AnimNext](AnimNext.md).

Sequencer operations are gathered in `ControlRigSequencerLibrary`, many of whose functions are also exposed to AI tools. Layered Control Rig tracks require a rig with Backwards Solve.

## How it works

- Editing (`ControlRigEditorAsset`) and runtime (`ControlRigRuntimeAsset`) assets are now separate. CVar `RigVM.BlueprintIndependentAssets` (default true) selects the new form. A function converts old Blueprints.
- Chain mapping in the Retargeter is per op. Ops that process IK goals (Blend to Source, Speed Plant, Stride Warp, Floor Constraint and others) must be children of Run IK Rig.
- In 5.9 the internals of the Control Rig hierarchy were reworked and the C++ functions taking element pointers were deprecated. The ones taking element keys remain.
- Physics moved out of core Control Rig into Control Rig Physics (Beta).

## Pitfalls

- A rig created from Python has no event nodes; add them yourself (Checked in the editor).
- `set_ik_rig` on a Retargeter adds no ops (Checked in the editor).
- The old API (`GetChainSettings` and similar) is deprecated since 5.6; rewrite through `get_op_controller`.
- The old "Retarget IK Goals" op is deprecated and old assets are split on load.
- The AI-oriented AnimationAssistantToolset (Experimental) has no IK Rig / Retargeter tools; call the controllers from Python.
- A mesh's `skeleton` cannot be swapped from Python (Checked in the editor).
- There is no public Verse API for Control Rig / IK Rig (as of main, 2026-11).

## Related

- [AnimNext](AnimNext.md)
- [Mover](Mover.md)
- [Sequencer_MovieRender](Sequencer_MovieRender.md)
- [MetaHuman](MetaHuman.md)
