# healthful.GetMaxHealth

> Summary: Returns the maximum health of the object. This value will be between 1.0 and Inf.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Returns the maximum health of the object. This value will be between 1.0 and Inf.
GetMaxHealth<public>()<transacts>:float
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetMaxHealth / GetHealth right after spawning` → `max=100.000000 health=100.000000`

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# オブジェクトの最大体力を返す。値は1.0からInfの間。
getmaxhealth_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Value := Character.GetMaxHealth()
            Print("GetMaxHealth の値: {Value}")
```
