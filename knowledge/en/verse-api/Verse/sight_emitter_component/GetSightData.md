# sight_emitter_component.GetSightData

> Summary: Returns this emitter's current sight_data, evaluated from the given detector position.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Returns this emitter's current sight_data, evaluated from the given detector position.
GetSightData<public>(DetectorPosition:(/Verse.org/SpatialMath:)vector3)<transacts>:sight_data = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetSightData from a point 500 short and a point 5000 above` → `near clarity=1.000000 pos=(L=-1200.000000,U=2000.000000,F=500.000000) det=(L=-1200.000000,U=2000.000000,F=0.000000) | far clarity=1.000000`
