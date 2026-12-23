# Quirks when building and capturing Niagara through MCP

> Summary: Pitfalls and workarounds when creating, placing and capturing Niagara systems with `NiagaraToolset_System` / `NiagaraToolset_Component`: template contents, material usage flags, greyed-out inputs, internal enum names, re-initialising after a rebuild, and the editor pausing when it is in the background.
> Applies to: UEFN v43.00 | Confidence: Partially verified (v43.00; repeated use of one method: build in the editor and capture)

## Problem / Background
- Niagara made through MCP kept showing "nothing visible", "stray white particles", "drawn with the default material" or "gone after rebuilding", and each had a different cause.
- Without automated capture at a chosen time, the result depends on the state of the editor.

## Solution

### 1. Creating
- The template `/Niagara/DefaultAssets/DefaultSystem` for `CreateNiagaraSystem` is **not empty: it contains a Fountain emitter**. Check with `GetSystemSummary` right after creation and remove unneeded emitters with `RemoveEmitter`.
- Add emitters from a template with `AddEmitter {templateEmitter}`. Building a "module name -> script name" map from the returned topology makes `SetStackInputData` references easier.
- After adding, apply the suggested fixes from `GetStackIssues` with `ApplyStackIssueFix`, and save after `GetSystemCompileState` shows no errors. Issues cannot be fetched while compiling (a "compiling..." message), so wait a moment.

### 2. Writing inputs
- A Niagara bool true is **-1** (`{"value": -1}`).
- A greyed-out input (with an EditCondition) becomes writable once you set its paired bool (for example `UsePositionOffset`) to true first.
- Enum values use the internal name (`NewEnumeratorN`), not the display name. The numbers do not match the display order, so look them up with `NiagaraToolset_Info.UEnum_Info` (example: mesh orientation None = `NewEnumerator7`).
- Disabling a module such as `InitialMeshOrientation` can leave a zero quaternion for the orientation and make the mesh disappear. Keep the module and set its mode to None.
- The mesh renderer of the UpwardMeshBurst template **holds two meshes**, and `Mesh Renderer Array Visibility Mode = Random` in InitializeParticle picks one each time. To use only your own mesh, reduce the `Meshes` array to one element.

### 3. Materials
- A particle material needs its usage flag (`bUsedWithNiagaraSprites` / `MeshParticles` / `Ribbons`). Without it, it is drawn with the default material at runtime (no error). In editor Python the names are like `used_with_niagara_sprites`.
- To swap the material of mesh particles, use the renderer's `OverrideMaterials` + `bOverrideMaterials`.

### 4. Re-initialising placed instances
- If you rebuild a system by removing and re-adding emitters, placed components stay in their old state and emit nothing. Set the system again with `NiagaraToolset_Component.SetSystem` (`bResetExistingOverrideParameters: true`). **Setting the same system is rejected**, so set a different system first and then switch back.
- In one case, after rebuilding an asset that was already placed, a single-mesh-particle emitter stopped rendering and the cause could not be identified. Rather than overwriting, **create a separately named asset per version**; it is easier to compare and roll back. `Delete` fails for an asset in use.

### 5. Capturing at a chosen time
- If the editor window is not in front, the editor stops real-time updates and the Niagara simulation stops too. With off-screen capture (SceneCapture) you only get the few frames right after it stopped.
- In editor Python, `NiagaraComponent.reset_system()` followed by `advance_simulation_by_time(seconds, 1/60)` captures the state at a given age regardless of the window state. Taking a sequence of frames at different ages lets you evaluate change over time and spot "empty right after placement (needs warm-up)".

```python
# Fragment (`niagara_component` is a Niagara component placed in the level; capture after calling it)
def advance_to(niagara_component, seconds):
    niagara_component.reset_system()
    niagara_component.advance_simulation_by_time(seconds, 1.0 / 60.0)
```

- Editor Python crashed the editor once during a call (v43.00, null reference, when called right after a restart). Keep capture-helper Python minimal and make sure the stage (backdrop, camera) can be rebuilt from saved data.

### MCP `AddModule` inserts "after" the module you specify (partially verified, v43.10)
- It inserts after the module given in `moduleName`. When order affects the look, specify the module name at the position you want. When changing a Niagara emitter from Python, the modified flag may not be set, so call `modify()` before saving (section 8 of [McpWriteVerification](McpWriteVerification.md)).

## Anti-patterns
- Creating from DefaultSystem and adding particles as is (the Fountain's white particles get mixed in).
- Tuning "the colour is wrong" without checking the particle material's usage flags.
- Capturing a rebuilt system without re-setting the placed component.
- Relying on real-time capture while the editor is in the background.
- Writing enum values by display name.

## Related
- [McpCapabilityMatrix](McpCapabilityMatrix.md) (which Niagara tools are available)
