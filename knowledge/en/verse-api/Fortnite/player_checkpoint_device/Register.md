# player_checkpoint_device.Register

> Summary: Registers this checkpoint for `Agent`. This sets the respawn point and can clear `Agent`'s inventory depending on this device's settings. Multiple `agent`s can be registered to this device at one time.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Registers this checkpoint for `Agent`. This sets the respawn point and can clear `Agent`'s inventory depending on this device's settings. Multiple `agent`s can be registered to this device at one time.
Register<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; IsRegistered and GetRegisteredAgents agree): `IsRegistered and GetRegisteredAgents → Register(P) → the same → Disable → Enable` → `before in=0 n=0 | register in=1 n=1`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Register while Disabled → IsRegistered → Enable → Register × 2 → GetRegisteredAgents. Running totals of events` → `off: reg=0 n=0 on: reg=1 n=1 again: n=2 first=1 perAgent=1`
- Partially verified (v44.00, in the editor): Register while disabled is ignored. Registering the same person twice puts them in GetRegisteredAgents twice (length 2). FirstActivationEvent and FirstActivationPerAgentEvent fire only once.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

register_example := class(creative_device):
    @editable
    Device:player_checkpoint_device = player_checkpoint_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人にリスポーン地点を登録する。
        Device.Register(Agent)
```
