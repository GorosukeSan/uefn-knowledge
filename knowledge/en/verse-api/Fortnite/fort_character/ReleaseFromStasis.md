# fort_character.ReleaseFromStasis

> Summary: Release this `fort_character` from stasis.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Release this `fort_character` from stasis.
ReleaseFromStasis<public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `PutInStasis → SetLinearVelocity(up 1500) → rise after 0.3 seconds → Release → again` → `inStasisRose=0.000000 releasedRose=0.000000`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `PutInStasis in the air → 0.5 s → ReleaseFromStasis → 0.5 s` → fall 0cm → 305cm

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }

# `fort_character` をスタシスから解放する。
releasefromstasis_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Character.ReleaseFromStasis()
```
