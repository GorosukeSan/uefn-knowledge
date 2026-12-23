# rng_device.Activate

> Summary: Randomly generate a number between *Value Limit 1* and *Value Limit 2*. * If the number is >= *Winning Value* then `WinEvent` is fired. * If the number is < *Winning Value* then `LoseEvent` is fired. * If the number = minimum then `RolledMinEvent` is fired. * If the number = maximum then `RolledMaxEvent` is fired. * `Agent` is used as the Instigator of the roll event.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Randomly generate a number between *Value Limit 1* and *Value Limit 2*.
# * If the number is >= *Winning Value* then `WinEvent` is fired.
# * If the number is < *Winning Value* then `LoseEvent` is fired.
# * If the number = minimum then `RolledMinEvent` is fired.
# * If the number = maximum then `RolledMaxEvent` is fired.
# * `Agent` is used as the Instigator of the roll event.
Activate<public>(Agent:agent):void = external {}

# Randomly roll a number within the configured min + max value range.
# * If the number is >= *Winning Value* then `WinEvent` is fired.
# * If the number is < *Winning Value* then `LoseEvent` is fired.
# * If the number = minimum then `RolledMinEvent` is fired.
# * If the number = maximum then `RolledMaxEvent` is fired.
Activate<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to Win / Lose / RolledMax / RolledMin → Activate(P) 10 times (0.6 seconds each) → counts → 3 times while Disabled → Enable → Cancel` → `10x win=1 lose=1 max=0 min=1 | disabled3x win=0 lose=0 | activate+cancel win=0 lose=0`
- Partially verified (v44.00, in the editor): with default settings, 10 Activate calls 0.6 seconds apart produced only 2 result events (Win 1, Lose 1). Activate while the number is spinning seems to be ignored (the spin time setting is not verified)
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Activate × 3 (every 3 seconds) → Cancel right after Activate → Disable → Activate → Enable → Activate. Running totals of events` → `| roll1: win=0 lose=1 max=0 min=0 | roll2: win=0 lose=1 max=0 min=0 | roll3: win=0 lose=2 max=0 min=1 | rollCancel: win=0 lose=2 max=0 min=1 | off: win=0 lose=2 max=0 min=1 | on: win=0 lose=3 max=0 min=2 `
- Partially verified (v44.00, in the editor): a result event may arrive more than 3 seconds after Activate. When the minimum comes up, both LoseEvent and RolledMinEvent fire.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

activate_example := class(creative_device):
    @editable
    Device:rng_device = rng_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人を起点に乱数を振る。
        Device.Activate(Agent)
```
