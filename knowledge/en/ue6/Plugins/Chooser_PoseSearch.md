# Chooser / PoseSearch: table-driven asset selection and Motion Matching (UE6)

> Summary: Chooser picks assets from a table of conditions and PoseSearch performs the Motion Matching search. A Chooser Table can be built and evaluated from Python, but animations cannot be added to a PoseSearch Database. Columns are evaluated left to right, so put expensive ones on the right.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

Items marked "Checked in the editor" were verified from Python in the editor.

## What it does

- Chooser Table: filters rows by inputs (speed, state tags and so on) and returns the row result (asset, class or another table)
- Proxy Table / Proxy Asset: resolves an abstract key such as "reload animation" to a concrete asset through a per-weapon table
- PoseSearch: indexes animation features (trajectory, foot positions and velocities and so on) and finds the pose closest to the current one (Motion Matching)

Both are released (some features are Experimental), and they may be enabled through Mover's dependencies even if you did not enable them (Checked in the editor).

## How to use it

### Building and evaluating a Chooser

In the editor create it with `ChooserTableFactory`; from Python build columns, rows and cells with `ChooserTableEditorLibrary`. The evaluate functions are Blueprint-internal and not exposed to Python, but `call_method` on the CDO worked (Checked in the editor). The example is our own (Unverified as written).

```python
import unreal

table = unreal.load_asset("/Game/Anim/CHT_Locomotion")
context = unreal.get_default_object(unreal.Character)  # object matching the table parameters
library = unreal.get_default_object(unreal.ChooserFunctionLibrary)

result = library.call_method("EvaluateChooser", (context, table, unreal.AnimSequence))
unreal.log(result)    # None if no row passes
```

Evaluation order (includes behaviour confirmed in the editor):

1. Columns filter rows from left to right
2. If several rows remain, they are sorted by the lowest cost from cost columns (Float Difference and similar)
3. Results are produced from the top and the first successful row is returned (all of them in all-results mode)
4. If nothing passes, the Fallback result; null when not set

A Float Range column includes both ends, so a boundary value matches several rows. The first one is the upper row (Checked in the editor).

### Locomotion with Motion Matching

The following steps were not tried in the editor.

1. Create a Pose Search Schema. Set the skeleton and add Trajectory and Pose channels (the default Pose bones are `foot_l` / `foot_r`; fix them for other skeletons).
2. Create a Pose Search Database, set the Schema, add animations and wait for indexing to finish.
3. In the AnimGraph connect `Motion Matching` to `Pose History` to Output Pose. Inertial blending needs an Inertialization node.
4. For CharacterMovement, build the trajectory with `PoseSearchGenerateTransformTrajectory` and feed it to `TransformTrajectory` of Pose History. With Mover use `UMoverTrajectoryPredictor` ([Mover](Mover.md)).
5. To switch databases by condition, give a Chooser the result type `PoseSearchDatabase`, evaluate it with AllResults and pass the result to `SetDatabasesToSearch`.

To compare several databases, put them in the same Normalization Set.

### Main defaults

| Item | Default |
|---|---|
| Schema SampleRate | 30 Hz |
| Trajectory channel Weight | 7.0 (other channels 1.0) |
| ContinuingPoseCostBias | -0.01 (favours continuing) |
| LoopingCostBias | -0.005 |
| Excluded range | last 0.3 s |
| Search mode | PCAKDTree (4 dimensions, 200 re-evaluated) |
| Motion Matching BlendTime | 0.2 s |

## How it works

- Databases are indexed asynchronously in the editor and stored in the DDC. Searching during indexing gives invalid results, reported as an ordinary log line rather than a warning.
- Total cost is the weighted squared difference of features plus biases from notifies and continuation. The Pose Search Debugger in Rewind Debugger shows the breakdown.
- The Chooser / Pose Search nodes for UAF are separate Experimental plugins with fewer settings than the AnimBlueprint versions ([AnimNext](AnimNext.md)).

## Pitfalls

- Animations cannot be added to a Database from Python or MCP (`DatabaseAnimationAssets` is not editable). Add them in the editor or from C++ (Checked in the editor).
- `PoseSearchSchemaFactory` and `PoseSearchDatabaseFactory` expect dialogs; from Python use `DataAssetFactory` (Checked in the editor).
- A Chooser is not saved automatically; call `save_asset` after building it from Python (Checked in the editor).
- Put the Pose Match column (Experimental) at the far right.
- Without a Proxy Table binding you get null; the Proxy Asset has no backup.
- `AddStructParam` keeps a reference, so do not pass temporaries.
- UAF Choosers cannot use Signature assets.

## Related

- [Mover](Mover.md)
- [AnimNext](AnimNext.md)
- [StateTree](StateTree.md)
