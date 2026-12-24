# disguise_device.RemoveAnyDisguise

> Summary: Removes any applied disguise from `player`. Includes disguises applied by any disguise device, or by a disguise kit.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes any applied disguise from `player`.
# Includes disguises applied by any disguise device, or by a disguise kit.
RemoveAnyDisguise<public>(Player:player):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `State → ApplyDisguise(P) → state, events → RemoveDisguise(P) → state, events → ApplyDisguise → RemoveAnyDisguise → state → IsEnabled, Disable, Enable` → `start applied=0 any=0 | apply applied=1 any=1 ev=apply,applyAny | remove applied=0 any=0 ev=remove,removeAny | apply+removeAny applied=0 any=0 ev=apply,applyAny,remove,removeAny | enabled=1 disable=0 applyWhileDisabled applied=0 any=0 enable=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Removes the applied disguise from `player`, including ones from other disguise devices or disguise kits.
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
