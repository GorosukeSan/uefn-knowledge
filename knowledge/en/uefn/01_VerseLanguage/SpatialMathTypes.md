# Converting between the two SpatialMath families (/UnrealEngine.com/Temporary and /Verse.org)

> Summary: `/UnrealEngine.com/Temporary/SpatialMath` (the older API family, announced as deprecated in v44.00) and `/Verse.org/SpatialMath` (the Scene Graph transform family) are different types. Mixing them gives type errors, and using both can leave extension functions unresolved. Go through the conversion functions and split `using` per file. In v44.00 `vector2` / `vector2i` moved to `/UnrealEngine.com/Temporary/UI`, and using both UI and SpatialMath makes vector2 functions and operators fail with 3518.
> Applies to: UEFN v44.00 | Confidence: Build-verified (v44.00)

## Problem / Background
- Passing a Temporary-family rotation to a Scene Graph transform is a type error.
- Using both in the same file can make same-named types and extension functions (e.g. `GetYawPitchRollDegrees`) ambiguous and unresolved.
- `fort_character.GetViewLocation` / `GetViewRotation` / `GetTransform` and similar use Temporary-family types. Up to v43.12, `TeleportTo` and `agent.Respawn` accepted only Temporary-family types, so calling them from a Scene Graph transform needed conversion with `FromVector3` / `FromRotation`; v44.00 added `/Verse.org/SpatialMath` overloads (digest (v44.00)).
- `/UnrealEngine.com/Temporary/SpatialMath` was announced as deprecated in v44.00 (release notes (v44.00)). v44.00 accepts both types.

## Solution

### 1. Use the conversion functions (prefer the version that takes the new type, if there is one)
Convert back and forth with `SpatialMath.FromRotation(...)`, `FromTransform(...)` and `FromVector3(...)`.
- In v44.00 these APIs have `/Verse.org/SpatialMath` overloads (digest (v44.00); runtime behaviour Unverified). Pass values as they are, without converting.
  - `fort_character.TeleportTo` / `fort_vehicle.TeleportTo` (`Position:vector3, Rotation:rotation`)
  - `agent.Respawn(RespawnTransform:transform)`
  - `fort_character.GetGlobalViewTransform()<transacts>:transform` (view position and orientation; the new-type version of `GetViewLocation` / `GetViewRotation`)
  - `keyframe_delta.DeltaTransform`
```verse
# fragment
# Target is a /Verse.org/SpatialMath transform
Character.TeleportTo[Target.Translation, Target.Rotation]
```
- Use conversion functions only for APIs that have no new-type version.
- Qualifying `FromVector3` as `(/UnrealEngine.com/Temporary/SpatialMath:)FromVector3(...)` was not resolved and gave 3506. Writing `using { /UnrealEngine.com/Temporary }` and calling `SpatialMath.FromVector3(...)` worked (Build-verified (v43.00)).

#### When passing to an API with a new-type version / when using a value from an API that returns only the old type
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary }
using { /Fortnite.com/Characters }

teleport_pad_component<public> := class<final_super>(component):
    # An API with a new-type version (TeleportTo in v44.00) takes the value as is, without conversion
    # Return value: true if moved. The caller (trigger logic, etc.) shows guidance when it is false
    TeleportHere<public>(Agent:agent):logic =
        Target := Entity.GetGlobalTransform()
        if (Character := Agent.GetFortCharacter[], Character.TeleportTo[Target.Translation, Target.Rotation]):
            true
        else:
            false

    # For an API that returns only the old type (GetViewLocation), convert first and then compute with new types
    # Return value: false if there is no character
    ViewDistance<public>(Agent:agent):?float =
        if (Character := Agent.GetFortCharacter[]):
            ViewLocation := SpatialMath.FromVector3(Character.GetViewLocation())
            option{Distance(ViewLocation, Entity.GetGlobalTransform().Translation)}
        else:
            false
```
(type-checked, v44.00)
- `TeleportTo` is `<decides>`, so call it in the `if` condition and return whether it moved as a `logic`.
- **No conversion is needed just to read a position.** `positional` (`fort_character` and others) has `GetGlobalTransform()<transacts>:(/Verse.org/SpatialMath:)transform` in addition to `GetTransform()` (Temporary family) (digest (v43.00)), which returns the Scene Graph transform directly. Do not write `SpatialMath.FromTransform(Character.GetTransform())`.

### 2. Split `using` by file and pass across the boundary as a tuple
In a file that uses only the Temporary family, reduce values to `tuple(float, float, float)`, and rebuild them in a file that uses `/Verse.org/SpatialMath`.
```verse
# fragment
# Verse.org side
FromXYZ<internal>(XYZ:tuple(float, float, float))<computes>:vector3 =
    vector3{Forward := XYZ(0), Left := -XYZ(1), Up := XYZ(2)}
```
Axis mapping: `Forward = X`, `Left = -Y` (sign flipped), `Up = Z`.

### 3. When an extension function cannot be resolved, compute it yourself
Do not rely on ambiguous extension functions; for example, compute yaw from the forward vector yourself.

### 4. Some APIs accept both families (digest declaration)
`SpawnParticleSystem` has vector3 overloads for both `/UnrealEngine.com/Temporary/SpatialMath` and `/Verse.org/SpatialMath`, and returns a cancelable. Keep the return value if you want to stop it later.

### 5. Move toward `/Verse.org/SpatialMath`
- The conversion functions are overloaded in both directions, and the argument type decides the direction. `FromScalarVector3` exists for Scale (declaration in the digest (v43.00)). How `FromVector3` treats signs when used on a Scale is Unverified, so **use `FromScalarVector3` for Scale**.
- `/Verse.org/SpatialMath` has `DistanceForwardLeft` (horizontal distance), `ReflectVector`, `MakeShortestRotationBetween`, `Slerp`, `GetYawPitchRollDegrees` and more.
- Migration policy: `/UnrealEngine.com/Temporary/SpatialMath` was announced as deprecated in v44.00, and v44.00 accepts both types (release notes (v44.00)). Base new code on `/Verse.org/SpatialMath` and convert old types at the boundary. If save data holds an old-type vector3, do not change its type as of v44.10 (→ [PersistableTypeRules](PersistableTypeRules.md)).

### 6. The positive direction of yaw is opposite to ArcTan(Left, Forward) (Verified (v43.00))
- `ArcTan(V.Left, V.Forward)` gives an angle where "forward = 0, turning left is positive" (LUF is right-handed, so counter-clockwise from above is positive).
- By contrast, the yaw of `MakeRotationFromYawPitchRollDegrees` was **positive clockwise** in the v43.00 editor (in code that turns a body toward its movement direction, passing `ArcTan(Left, Forward)` unchanged faced the wrong way only when moving left or right, while forward/back looked correct).
- Do not hard-code the sign; check it with the forward axis after rotating by 90 degrees:
```verse
using { /Verse.org/SpatialMath }

yaw_helper<public> := module:
    # 1.0 if the yaw of MakeRotationFromYawPitchRollDegrees turns left, -1.0 if it turns right
    YawSign<public>()<reads>:float =
        if (MakeRotationFromYawPitchRollDegrees(90.0, 0.0, 0.0).GetForwardAxis().Left >= 0.0) then 1.0 else -1.0

    # Yaw (degrees) to face the horizontal direction Dir
    YawDegreesToFace<public>(Dir:vector3)<reads>:float =
        ArcTan(Dir.Left, Dir.Forward) * 180.0 / PiFloat * YawSign()

    # The caller passes this rotation straight to TeleportTo or SetGlobalTransform
    RotationToFace<public>(Dir:vector3)<reads>:rotation =
        MakeRotationFromYawPitchRollDegrees(YawDegreesToFace(Dir), 0.0, 0.0)
```
(type-checked, v44.00)
- Forward/back looks the same even with the sign reversed, so always test by moving **left and right**.

### 7. In input mapping (Character.Move), left/right is "right is positive" (Verified (v43.00))
- Reading the two axes of an input_action (such as `Character.Move`) as a `vector3` gave `Left = -1` for A and `Left = +1` for D (UE's "right is positive" comes through unchanged). Flip the sign when using it as LUF's Left.

### 8. vector2 / vector2i live in `/UnrealEngine.com/Temporary/UI` (Build-verified (v44.00))
- Up to v43.12, `vector2` / `vector2i` lived in `/UnrealEngine.com/Temporary/SpatialMath`, and using both that and UI did not give 3518. In v44.00 the definitions moved to `/UnrealEngine.com/Temporary/UI`, and `(/UnrealEngine.com/Temporary/SpatialMath:)vector2` became an alias for it. The type is the same, so passing existing values around still works.
- Functions and operators are defined separately in both modules. Therefore **if one file uses both `/UnrealEngine.com/Temporary/UI` and `/UnrealEngine.com/Temporary/SpatialMath`, calls taking vector2 / vector2i arguments give 3518 (two overloads match)**. Affected: `Distance` `DistanceSquared` `DotProduct` `Lerp` `ReflectVector` `ToString` `ToVector2` `ToVector2i` `IsAlmostEqual` `Equals`, the operators `+` `-` `*` `/` and unary `-`.
- Not affected: creating `vector2{X := 1.0, Y := 2.0}`, reading `.X` / `.Y`, and the vector3 versions of the functions (such as `Distance(A:vector3, B:vector3)`).
- Fix (either one):
```verse
# fragment
# (a) In a file that uses only vector2, using only UI is enough (UI alone provides vector2 and the functions)
using { /UnrealEngine.com/Temporary/UI }

# (b) In a file that needs both, qualify the call
D := (/UnrealEngine.com/Temporary/UI:)Distance(A, B)
```
- Standalone Verse type checkers run outside UEFN (ones that only read the digest) cannot detect this 3518 (they report OK with either the v43.12 or v44.00 digest). Confirm with UEFN's BuildAll.

### 9. Key points of the official migration guide (official docs; not verified in a session)
From the official "SpatialMath migration guide" (as of 2026-12).
- From v44.00 you can migrate one file at a time. Epic functions that take the old types also take the new ones.
- **Do not change the type of a persisted vector3.** Changing it to the new vector3 in v44.00 fails with V3645 (the type does not match the published definition). Kept as the old type, it reads and writes as before. rotation / transform were never persistable, and vector2 / vector2i need no change because they are aliases.
- The old system is left-handed (X forward, Y right, Z up); the new one is right-handed (Forward, Left, Up). The only change is the sign: Left = -Y. Positions, directions and offsets are negated; quantities without a direction, such as scale, are not.
- **Changing an `@editable` vector3 to the new type resets the value set in the editor.** Note the values first and enter them again after migrating.

| Old | New |
|---|---|
| `Rot.RotateVector(V)` | `V * Rot` (inverse rotation: `V * Rot.Invert()`) |
| `A.RotateBy(B)` | `A * B` (A first; inverse: `A * B.Invert()`) |
| `TransformVector(T, V)` | `V * T` (NoScale version: `V * T.Rotation + T.Translation`) |
| `DistanceXY` / `LengthXY` family | `DistanceForwardLeft` / `LengthForwardLeft` family |
| `CrossProduct` | `CrossProductLeftHanded` for the same result (the new `CrossProduct` is right-handed) |
| `MakeRotation(Axis, Rad)` | `MakeRotationRadians` / `MakeRotationDegrees` (the sign of the angle is mirrored) |
| `GetYawPitchRollDegrees()[0]` | The return becomes `tuple(float, float, float)`, so read it with `(0)` |
| `GetLocalForward` / `GetLocalRight` / `GetLocalUp` | `GetForwardAxis()` / `-GetLeftAxis()` / `GetUpAxis()` |
| `MakeShortestRotationBetween(RotA, RotB)` | `RotA.Invert() * RotB` (the vector3 version keeps its name) |

- After rewriting rotation formulas by hand, check the order of rotations in game.
- APIs that gained new-type overloads in v44.00, besides the list in section 1: `SpawnProp`, `SpawnParticleSystem`, debug drawing (`DrawLine` / `DrawBox` / `DrawSphere` and so on) and `MakeNavigationTarget`. `creative_object.GetTransform()` becomes `GetGlobalTransform()` / `SetGlobalTransform()`, and `DeltaLocation` / `DeltaRotation` / `DeltaScale` of `keyframe_delta` are combined into `DeltaTransform`. New-type versions of `TeleportTo[Position, Rotation]` and `MoveTo(Position, Rotation, Time)` on `creative_object` are not available as of v44.10.
- Convert at the boundary with `FromVector3` (positions and directions; negates Left), `FromScalarVector3` (scale and the like; no negation), `FromRotation` and `FromTransform`. When migration is done, remove the conversion calls and the old using.
- Using both modules in one file makes the names `vector3`, `rotation` and `transform` ambiguous. Keep one module per file and convert at the boundary. If you must use both, fully qualify (a `vector3{}` literal needs qualification).
- New projects should use only `/Verse.org/SpatialMath` for 3D and `/UnrealEngine.com/Temporary/UI` for the 2D used by UI.

## Anti-patterns
- Using both SpatialMath families in one file and mixing type names.
- Using both `/UnrealEngine.com/Temporary/UI` and `/UnrealEngine.com/Temporary/SpatialMath` in one file and doing vector2 arithmetic (3518).
- Deliberately converting to the old types to pass to an API that has a `/Verse.org/SpatialMath` version (`TeleportTo`, `Respawn`).
- Putting the Y-axis sign into Left without converting it.
- Passing an `ArcTan(Left, Forward)` angle to the yaw of `MakeRotationFromYawPitchRollDegrees` without checking the sign, and judging it "correct" after moving only forward/back.

## Related
- [PersistableTypeRules](PersistableTypeRules.md)
