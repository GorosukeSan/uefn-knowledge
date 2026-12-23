# Coordinate mapping and converting a BP Actor to entities

> Summary: How MCP tool coordinates (UE XYZ) map to Scene Graph / Verse SpatialMath (Forward/Left/Up), how Transforms behave when you create entities through MCP, and the procedure for moving a BP Actor into an entity hierarchy.
> Applies to: UEFN v44.00 | Confidence: Partially verified

## Problem / Background
- Creating an entity with a parent specified makes the location parent-relative, and an entity has ended up far from where it was intended.
- Passing only a position to `SetEntityTransform` resets rotation to 0 and scale to 1.
- MCP has no tool for reading a BP's SCS tree (as of v44.00).

## Solution

### 1. Coordinate mapping
- Forward = X, Left = −Y, Up = Z (only Y flips sign; scale is unchanged).
- MCP Actor / Scene / Entity tools exchange UE XYZ and are converted on save, so **no re-mapping is needed** (flipping gives a mirror image; Partially verified (v43.00); not checked in v44.00). Only when you write back a value read directly from `transform_component.LocalTransform` do you map left → −y.
- Verse's `/Verse.org/SpatialMath` and `/UnrealEngine.com/Temporary/SpatialMath` are different types with the same names. Convert with `FromVector3` / `FromRotation` / `FromTransform` (Y flip) and `FromScalarVector3` (scale), and never mix them within one calculation. The v44.00 release notes deprecate the Temporary side, so write new code against `/Verse.org/SpatialMath` (LUF) (→ [01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md)). `MakeRotation(Up, +a)` turns the opposite way from UE's yaw.
- The rendering matrix is not mirrored, so you do not need to rebuild materials for FLU. If a billboard (camera-facing alignment + single-sided material) does not show, suspect the sign of roll in the conversion.

#### Sample: placing an entity from UE coordinates in Verse

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

ue_position_component<public> := class<final_super>(component):
    # UE coordinates in cm, in the same order MCP reports them
    @editable
    UeX<public>:float = 0.0

    @editable
    UeY<public>:float = 0.0

    @editable
    UeZ<public>:float = 0.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        MoveTo(UeX, UeY, UeZ)

    MoveTo<private>(X:float, Y:float, Z:float):void =
        Current := Entity.GetGlobalTransform()
        NewTransform := transform:
            # Forward = X, Left = -Y, Up = Z
            Translation := vector3{Forward := X, Left := -Y, Up := Z}
            # keep the current rotation and scale
            Rotation := Current.Rotation
            Scale := Current.Scale
        Entity.SetGlobalTransform(NewTransform)
```
(type-checked, v44.10)

The fields take the coordinates exactly as MCP reports them, and the Y sign flip lives in one place in Verse. The current rotation and scale are carried over, because passing only a position resets them. It is type-checked only and has not been run in UEFN.

### 2. Creating entities through MCP (key points; the canonical page is [05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md))
- In the v44.00 MCP, `CreateEntity` / `SetEntityTransform` / `GetEntityTransform` / `ReparentEntity` below live in `EntityEditor.SceneGraphEditorSubsystem` (confirmed from the tool list; Partially verified (v44.00); they moved from `ValkyrieToolset.EntityToolset` in v43.x). Whether coordinates behave as in v43.00 has not been rechecked in v44.00.
- Create → re-enter **all** of position, rotation and scale with `SetEntityTransform` (always world) → read back with `GetEntityTransform`. Coordinates of `CreateEntity` with a parent are parent-relative, and a position-only `SetEntityTransform` resets rotation to 0 and scale to 1. See the page above for the procedure and quirks.
- Verify coordinates by a different route than the tool round trip (comparison with LocalTransform, a ray cast into the world, a parent/child test in mid-air).

### 3. BP Actor → entity conversion
1. Extract `<Name>_GEN_VARIABLE` from the `.uasset` name table to get the component names.
2. Pass `<BP>.<BP>_C:<Name>_GEN_VARIABLE` to `GetProperties` of `EditorToolset.ObjectToolset` (up to v43.12 the tool was named `ObjectTools.get_properties`) to read StaticMesh / OverrideMaterials / Relative* (passing the BP itself gives the CDO, from which the SCS and parents cannot be read).
3. Work out parent/child from the Transforms (if the parent's scale is applied, it is a child of the parent mesh).
4. Mapping: root → parent entity holding the feature component, StaticMesh → one entity per mesh, PointLight → capsule_light if `SourceLength > 0`, sphere_light if 0 (`LightColor` → `ColorFilter`).
5. BP collision and logic do not carry over automatically. If you want to move a static mesh actor that Verse cannot remove, rebuild it as an entity.

### 4. Parent/child and coordinate comparison tests (Partially verified (v43.00; editor values), 15/15 matched)
We calculated expected values ourselves from UE's rotation matrix (FRotationMatrix) and compared them with MCP read-backs. Values in the editor (before running).
| Test | Result |
|---|---|
| `CreateEntity` at (100,0,0) under a parent (yaw 90, scale 2) | Interpreted as parent-relative; the world position includes the parent's rotation and scale |
| Reading `LocalTransform` | (forward, left, up) = (X, −Y, Z). Local +Y 50 is left −50 |
| `SetEntityTransform` (world) on a child | Placed exactly in world space; LocalTransform is recomputed by dividing out the parent's rotation and scale |
| Moving the parent | The child's world position follows |
| `ReparentEntity` (re-parenting, detaching to no parent) | Both keep the world position (local is recomputed). Omitting `newParent` detaches to the level root |
| Parent with pitch 30, yaw 45, roll 60 combined | The child's world position and rotation follow UE's rotation order (FRotator) |
| Parent with non-uniform scale (1,3,0.5) and mirror scale (−1,1,1) | Applied per axis to the child's offset (same as UE) |
| Three levels (yaw 45 each) | The grandchild's world yaw = 90, and the position composes level by level |
| Prefab contents (200,0,0) → instance placed at yaw 180 | Contents are relative to the prefab root, and the instance's rotation applies |
- Conclusion: the parent/child coordinate math itself follows the same rules as UE's actor hierarchy, with no contradiction. The incident was only a mix-up about "which API is parent-relative" (the transform at creation is parent-relative, `SetEntityTransform` / `GetEntityTransform` are world, `LocalTransform` is parent-relative in LUF).
- Behavior while running (Verse `SetGlobalTransform` / `SetLocalTransform`) was not checked in this test.
- `LocalTransform` is relative to "the parent, or the origin specified with `SetOrigin`". In the v44.00 digest the entity itself implements `origin`, so when another entity is used as the origin, it is relative to that entity's global transform (declared in the digest; → 4 in [RuntimeEntityConstruction](RuntimeEntityConstruction.md)). Up to v43.12, making an entity the origin of another required `entity_origin{Entity := X}`.

### 5. Reading a prefab's child with `GetEntityTransform` returns (0,0,0) (Partially verified)
- The position of a child inside a prefab looks like 0 with `GetEntityTransform`. Read the actual relative position from `LocalTransform` of `transform_component`. Checking on the placed instance is the surest way.
- The incident where an entity created with a parent gets parent-relative coordinates also happens when you align positions afterwards. After placement, align to the absolute position with `SetEntityTransform`.

## Anti-patterns
- Flipping Y by hand on MCP values.
- Calling SetEntityTransform with only a position.
- Passing world coordinates as the transform of a create-with-parent call (it is applied again as parent-relative).

## Related
- [01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md)
- [05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
