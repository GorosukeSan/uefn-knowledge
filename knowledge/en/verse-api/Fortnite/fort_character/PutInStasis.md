# fort_character.PutInStasis

> Summary: Puts this `fort_character` into stasis, preventing certain types of movement specified by `Args`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Puts this `fort_character` into stasis, preventing certain types of movement specified by `Args`.
PutInStasis<public>(Args:stasis_args)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `SetLinearVelocity during PutInStasis → movement after 0.3 seconds → Release` → `moved=0.000000`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `PutInStasis in the air → 0.5 s → ReleaseFromStasis → 0.5 s` → fall 0cm → 305cm

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# キャラクターを 3 秒間止める。回って周りを見るのだけは許す。
putinstasis_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        spawn{Freeze(Agent)}

    Freeze(Agent:agent)<suspends>:void =
        if (Character := Agent.GetFortCharacter[]):
            Character.PutInStasis(stasis_args{AllowTurning := true})
            Sleep(3.0)
            Character.ReleaseFromStasis()
```
