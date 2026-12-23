# post_process_device.BlendIn

> Summary: Starts blending in the post process effect to the set strength only for the instigating `Agent`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Starts blending in the post process effect to the set strength only for the instigating `Agent`.
BlendIn<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): BlendingInCompleteEvent fired once. It did not fire with BlendInForAll on the same device.
- Partially verified (v44.00, in the editor): `BlendInForAll → 3 seconds → BlendOutForAll → 3 seconds → Disable → BlendInForAll → Enable → BlendIn(P) → ResetForAll. Running totals of completion events` → `| inAll: inDone=0 outDone=0 | outAll: inDone=0 outDone=0 | off: inDone=0 outDone=0 | inOff: inDone=0 outDone=0 | on: inDone=0 outDone=0 | inP: inDone=1 outDone=0 | reset: inDone=1 outDone=0 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

blendin_example := class(creative_device):
    @editable
    Device:post_process_device = post_process_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人に効果をブレンドインする。
        Device.BlendIn(Agent)
```
