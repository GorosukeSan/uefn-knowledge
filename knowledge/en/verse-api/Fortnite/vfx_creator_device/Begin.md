# vfx_creator_device.Begin

> Summary: Starts playing the effect.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Starts playing the effect.
Begin<public>():void = external {}

# Starts the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
Begin<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Begin() → End() → Begin(P) → End(P)` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

begin_example := class(creative_device):
    @editable
    Device:vfx_creator_device = vfx_creator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人の位置でエフェクトを再生する。
        Device.Begin(Agent)
```
