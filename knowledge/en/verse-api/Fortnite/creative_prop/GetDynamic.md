# creative_prop.GetDynamic

> Summary: Get whether a ‘creative_prop’ is dynamic (affected by physics functions).
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Get whether a ‘creative_prop’ is dynamic (affected by physics functions).
GetDynamic<native><public>()<reads>:logic
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetDynamic(false) → GetDynamic → SetLinearVelocity(800 up) → change in velocity and position` → `dynamic=0 v=(L=0.000000,U=0.000000,F=0.000000) moved=0.000000` — with physics disabled (physics not enabled in the island settings / this prop has no FortPhysicsComponent). As the digest says, "does nothing if physics is disabled": GetDynamic was still false after SetDynamic(true), and velocity, position and orientation did not change
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `creative_prop` がダイナミック（物理関数の影響を受ける状態）かどうかを返す。
getdynamic_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Prop.GetDynamic() = true):
            Print("GetDynamic は true")
        else:
            Print("GetDynamic は false")
```
