# camera_modifier.Evaluate

> Summary: camera_modifier.Evaluate
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
Evaluate<override><native_callable>(InValue:camera_state)<reads>:camera_state = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Evaluate with the base camera_modifier{} and a derived one that adds Up+100 (input Up=1)` → `base=(L=0.000000,U=1.000000,F=0.000000) shift=(L=0.000000,U=101.000000,F=0.000000)`
- Partially verified (v44.00, in the editor): `Do all fields come back as is from Evaluate of the base camera_modifier{}?` → `yaw=30.000000 orthoW=77.000000 weight=0.250000 near=3.000000 proj=Orthographic`
- Partially verified (v44.00, in the editor): `When a derived Evaluate returns a camera_state with only some fields specified, the unspecified fields` → `scaledUp=10.000000 orthoWidthNotCopied=1000.000000`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

MakeNear<constructor>(Source:camera_state)<computes> := camera_state:
    NearClippingPlaneDistance := option{10.0}
    CloneCameraState<constructor>(Source)

evaluate_example := class(camera_modifier):
    # 受け取った camera_state の近クリップ面だけを変える
    Evaluate<override>(InValue:camera_state)<reads>:camera_state =
        MakeNear(InValue)
```
