# disguise_device.Disable

> Summary: Disables this device, preventing it from listening to inputs. Disguises applied by this device are not removed when the device is disabled.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables this device, preventing it from listening to inputs.
# Disguises applied by this device are not removed when the device is disabled.
Disable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; IsEnabled and ApplyDisguise having no effect while disabled agree): `State → ApplyDisguise(P) → state, events → RemoveDisguise(P) → state, events → ApplyDisguise → RemoveAnyDisguise → state → IsEnabled, Disable, Enable` → `start applied=0 any=0 | apply applied=1 any=1 ev=apply,applyAny | remove applied=0 any=0 ev=remove,removeAny | apply+removeAny applied=0 any=0 ev=apply,applyAny,remove,removeAny | enabled=1 disable=0 applyWhileDisabled applied=0 any=0 enable=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスを無効にし、入力の待ち受けを止める。このデバイスが適用したディスガイズは無効化しても解除されない。
disable_example := class(creative_device):
    @editable
    Target:disguise_device = disguise_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Disable()
```
