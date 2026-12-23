# barrier_device.RemoveAllFromIgnoreList

> Summary: Removes all `agent`s from the ignore list. `Agent`s will still be ignored if they are on an ignored team or of an ignored class.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes all `agent`s from the ignore list. `Agent`s will still be ignored if they are on an ignored team or of an ignored class.
RemoveAllFromIgnoreList<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddToIgnoreList(P) → RemoveFromIgnoreList(P) → RemoveAllFromIgnoreList → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 無視リストから `agent` をすべて外す。無視対象のチームやクラスに属する `agent` は引き続き無視される。
removeallfromignorelist_example := class(creative_device):
    @editable
    Target:barrier_device = barrier_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.RemoveAllFromIgnoreList()
```
