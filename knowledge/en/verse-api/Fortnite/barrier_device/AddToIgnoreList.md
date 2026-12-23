# barrier_device.AddToIgnoreList

> Summary: Adds the specified `agent` to a list of additional `agent`s that the Barrier should ignore. This list is in addition to the Ignore Team and Ignore Class options. Note: Has no effect on bullets.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Adds the specified `agent` to a list of additional `agent`s that the Barrier should ignore. This list is in addition to the Ignore Team and Ignore Class options. Note: Has no effect on bullets.
AddToIgnoreList<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddToIgnoreList(P) → RemoveFromIgnoreList(P) → RemoveAllFromIgnoreList → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## Notes
- Has no effect on projectiles

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Barrier が無視する `agent` のリストに `Agent` を追加する。
addtoignorelist_example := class(creative_device):
    @editable
    Target:barrier_device = barrier_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.AddToIgnoreList(Agent)
```
