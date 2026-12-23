# telekineticon_component.GetHeldProp

> Summary: Get the current object being grabbed. Fails if no object is being grabbed.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Items`

## Declaration
```verse
# Get the current object being grabbed. Fails if no object is being grabbed.
GetHeldProp<native><public>()<transacts><decides>:creative_prop
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `telekineticon_component holding nothing: GetHeldProp[], Drop[], CurrentHoldDistance and defaults` → `held=0 drop=0 holdDistance=false grabRange=750.000000 stiffness=1250.000000 break=500.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Items }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

getheldprop_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Telekinesis := Entity.GetComponent[telekineticon_component]):
            if (Prop := Telekinesis.GetHeldProp[]):
                Print("プロップを掴んでいる")
            else:
                Print("何も掴んでいない")
```
