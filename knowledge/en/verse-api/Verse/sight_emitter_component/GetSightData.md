# sight_emitter_component.GetSightData

> Summary: Returns this emitter's current sight_data, evaluated from the given detector position.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Returns this emitter's current sight_data, evaluated from the given detector position.
GetSightData<public>(DetectorPosition:(/Verse.org/SpatialMath:)vector3)<transacts>:sight_data = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetSightData from a point 500 short and a point 5000 above` → `near clarity=1.000000 pos=(L=-1200.000000,U=2000.000000,F=500.000000) det=(L=-1200.000000,U=2000.000000,F=0.000000) | far clarity=1.000000`

## Specification
- In the editor: calling from a point 500 in front gives `clarity=1.000000`, `pos` is the emitter's position and `det` is the passed point. `clarity=1.000000` even from a point 5000 above (`Clarity` does not change with distance).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

Report(Emitter:sight_emitter_component, DetectorPosition:vector3)<transacts>:void =
    # 検出側の位置から見た、いまの見え方
    Data := Emitter.GetSightData(DetectorPosition)
    Print("clarity: {Data.Clarity}")
```
