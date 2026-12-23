# disguise_device.RemoveAnyDisguise

> Summary: Removes any applied disguise from `player`. Includes disguises applied by any disguise device, or by a disguise kit.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes any applied disguise from `player`.
# Includes disguises applied by any disguise device, or by a disguise kit.
RemoveAnyDisguise<public>(Player:player):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; IsDisguiseApplied and the Apply / Remove events agree): `State → ApplyDisguise(P) → state, events → RemoveDisguise(P) → state, events → ApplyDisguise → RemoveAnyDisguise → state → IsEnabled, Disable, Enable` → `start applied=0 any=0 | apply applied=1 any=1 ev=apply,applyAny | remove applied=0 any=0 ev=remove,removeAny | apply+removeAny applied=0 any=0 ev=apply,applyAny,remove,removeAny | enabled=1 disable=0 applyWhileDisabled applied=0 any=0 enable=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `player` から適用中のディスガイズを解除する。他のディスガイズデバイスやディスガイズキットによるものも含む。
removeanydisguise_example := class(creative_device):
    @editable
    Target:disguise_device = disguise_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            Target.RemoveAnyDisguise(Player)
```
