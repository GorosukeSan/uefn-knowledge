# fort_character.IsVulnerable

> Summary: Succeeds if this `fort_character` can be damaged. Fails if this `fort_character` cannot be damaged.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Succeeds if this `fort_character` can be damaged. Fails if this `fort_character` cannot be damaged.
IsVulnerable<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `IsVulnerable → SetVulnerability(false) → restore` → `before=1 afterFalse=0 restored=1`
<!-- CHK:BEGIN -->
- Verified (v44.00, in the editor; the IsVulnerable value and whether Damage reduces health): `Damage(10) while invulnerable → turn it off → Damage(10)` → invulnerable: IsVulnerable fails and health stays 100 (DamagedEvent arrives with amount 0). After restoring: health 90, amount 10

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_character` がダメージを受けられる状態なら成功し、受けられなければ失敗する（`<decides>`）。
isvulnerable_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Character.IsVulnerable[]):
                Print("IsVulnerable が成功した")
            else:
                Print("IsVulnerable が失敗した")
```
