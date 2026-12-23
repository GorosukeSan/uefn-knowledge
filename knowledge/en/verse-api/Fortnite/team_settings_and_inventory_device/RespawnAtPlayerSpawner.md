# team_settings_and_inventory_device.RespawnAtPlayerSpawner

> Summary: Spawn `Player` from the most appropriate `player_spawner_device` available (team match, highest priority, enemy proximity, etc). Uses the device's `Should Respawn Alive Players` setting to control behavior when called on an alive player. If no valid spawner is found, the player will respawn from skydive.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawn `Player` from the most appropriate `player_spawner_device` available (team match, highest priority, enemy proximity, etc).
# Uses the device's `Should Respawn Alive Players` setting to control behavior when called on an alive player.
# If no valid spawner is found, the player will respawn from skydive.
RespawnAtPlayerSpawner<public>(Player:player):void = external {}

# Spawn `Player` from the most appropriate `player_spawner_device`, selected from the provided `SpawnerGroup` array.
# Uses the device's `Should Respawn Alive Players` setting to control behavior when called on an alive player.
# If no valid spawner is found, the player will respawn from skydive.
RespawnAtPlayerSpawner<public>(Player:player, SpawnerGroup:[]player_spawner_device):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- If no valid spawner is found, the player respawns by skydiving.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

respawnatplayerspawner_example := class(creative_device):
    @editable
    Device:team_settings_and_inventory_device = team_settings_and_inventory_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 条件に合うスポナーから押した人をリスポーンさせる。
        if (Player := player[Agent]):
            Device.RespawnAtPlayerSpawner(Player)
```
