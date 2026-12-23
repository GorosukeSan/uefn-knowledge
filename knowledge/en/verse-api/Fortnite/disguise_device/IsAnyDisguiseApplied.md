# disguise_device.IsAnyDisguiseApplied

> Summary: Succeeds if the provided `player` has any disguise applied. Includes disguises applied by any disguise device, or by a disguise kit.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the provided `player` has any disguise applied.
# Includes disguises applied by any disguise device, or by a disguise kit.
IsAnyDisguiseApplied<public>(Player:player)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; IsDisguiseApplied and the Apply / Remove events agree): `State → ApplyDisguise(P) → state, events → RemoveDisguise(P) → state, events → ApplyDisguise → RemoveAnyDisguise → state → IsEnabled, Disable, Enable` → `start applied=0 any=0 | apply applied=1 any=1 ev=apply,applyAny | remove applied=0 any=0 ev=remove,removeAny | apply+removeAny applied=0 any=0 ev=apply,applyAny,remove,removeAny | enabled=1 disable=0 applyWhileDisabled applied=0 any=0 enable=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `player` に何らかのディスガイズが適用されていれば成功する（`<decides>`）。
isanydisguiseapplied_example := class(creative_device):
    @editable
    Target:disguise_device = disguise_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            if (Target.IsAnyDisguiseApplied[Player]):
                Print("IsAnyDisguiseApplied が成功した")
            else:
                Print("IsAnyDisguiseApplied が失敗した")
```
