# creative_prop.SetDynamic

> Summary: Set whether a ‘creative_prop’ is dynamic (affected by physics functions). Will not do anything if physics is disabled OR the prop does not have a FortPhysicsComponent.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set whether a ‘creative_prop’ is dynamic (affected by physics functions). Will not do anything if physics is disabled OR the prop does not have a FortPhysicsComponent.
SetDynamic<native><public>(Dynamic:logic):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default of GetDynamic and GetMass → TeleportTo 2m up → SetDynamic(true) → GetDynamic and the height fallen in 1 second` → `valid=1 dynamic0=0 mass=38.841908 set->dynamic=0 fell=0.000000` — with physics disabled (physics not enabled in the island settings / this prop has no FortPhysicsComponent). As the digest says, "does nothing if physics is disabled": GetDynamic was still false after SetDynamic(true), and velocity, position and orientation did not change
<!-- CHK:BEGIN -->

## Notes
- No effect if physics is disabled or there is no FortPhysicsComponent

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `creative_prop` がダイナミック（物理関数の影響を受ける状態）かどうかを設定する。
setdynamic_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.SetDynamic(true)
```
