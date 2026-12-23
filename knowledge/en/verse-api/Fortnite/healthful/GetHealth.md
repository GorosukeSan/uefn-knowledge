# healthful.GetHealth

> Summary: Returns the health state of the object. This value will be between 0.0 and `GetMaxHealth`
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Returns the health state of the object. This value will be between 0.0 and `GetMaxHealth`
GetHealth<public>()<transacts>:float
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetHealth(37) → GetHealth → restore` → `set37=37.000000 restored=100.000000`
- Verified (v44.00, in the editor; the difference of Get readings and the amounts passed by events): `Set health to 150/200 and shield to 40/150, then Damage(60) → Heal(70)` → 130 / 0 (DamagedShieldEvent 40, DamagedEvent 20) → 200 / 0 (HealedEvent 70)

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# オブジェクトの現在の体力を返す。値は0.0から`GetMaxHealth`の間。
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
            Print("GetHealth の値: {Value}")
```
