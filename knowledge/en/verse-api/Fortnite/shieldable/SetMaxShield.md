# shieldable.SetMaxShield

> Summary: Sets the maximum shield state of the object. * MaxShield will be clamped between 0.0 and Inf. * Current shield state will be scaled up or down based on the scale difference between the old and new MaxShield state.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Sets the maximum shield state of the object.
# * MaxShield will be clamped between 0.0 and Inf.
# * Current shield state will be scaled up or down based on the scale difference between the old and new MaxShield state.
SetMaxShield<public>(MaxShield:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetMaxShield(30) → SetShield(80) (a value above the max) → restore` → `max=30.000000 setShield80=30.000000 | restored max=100.000000 shield=0.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

setmaxshield_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            if (Character := Player.GetFortCharacter[]):
                Check(Character)

    Check(Target:shieldable):void =
        Target.SetMaxShield(100.0)
```
