# healthful.GetHealth

> Summary: Returns the health state of the object. This value will be between 0.0 and `GetMaxHealth`
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Returns the health state of the object. This value will be between 0.0 and `GetMaxHealth`
GetHealth<public>()<transacts>:float
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `SetHealth(37) → GetHealth → restore` → `set37=37.000000 restored=100.000000`
- v44.00: `Set health to 150/200 and shield to 40/150, then Damage(60) → Heal(70)` → 130 / 0 (DamagedShieldEvent 40, DamagedEvent 20) → 200 / 0 (HealedEvent 70)

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Returns the object's current health. The value is between 0.0 and `GetMaxHealth`.
gethealth_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Value := Character.GetHealth()
            Print("GetHealth value: {Value}")
```
