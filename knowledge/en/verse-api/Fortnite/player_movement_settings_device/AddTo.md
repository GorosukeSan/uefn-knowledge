# player_movement_settings_device.AddTo

> Summary: Adds the movement settings to the provided agent, activating if it is in the highest priority. * The highest priority device is applied to players and test players. Ties are broken by which is applied most recently. * Fails if the provided agent is unsupported including NPC agents like Guard, Wildlife or Custom NPCs.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Adds the movement settings to the provided agent, activating if it is in the highest priority.
# * The highest priority device is applied to players and test players. Ties are broken by which is applied most recently.
# * Fails if the provided agent is unsupported including NPC agents like Guard, Wildlife or Custom NPCs.
AddTo<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `GetRegisteredAgents, IsEnabled, GetPriority → AddTo(P) → RemoveFrom(P) → AddToAll → RemoveFromAll → Disable → Enable` → `priority=0.000000 start reg=1 enabled=1 | addTo reg=1 enabled=1 | removeFrom reg=0 enabled=1 | addToAll reg=1 enabled=1 | removeFromAll reg=0 enabled=1 | disable reg=0 enabled=0 | enable reg=0 enabled=1`

## Notes
- Fails with unsupported `agent`, such as NPC agents like guards.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

addto_example := class(creative_device):
    @editable
    Device:player_movement_settings_device = player_movement_settings_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人に移動設定を適用する。
        Device.AddTo(Agent)
```
