# collectible_object_device.Show

> Summary: Makes the collectible visible.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Makes the collectible visible.
Show<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Hide → Show → Respawn(P) → RespawnForAll` → `no error`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# コレクタブルを見えるようにする。
show_example := class(creative_device):
    @editable
    Target:collectible_object_device = collectible_object_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Show()
```
