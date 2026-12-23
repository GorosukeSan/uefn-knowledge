# player_spawner_device.SpawnPlayer

> Summary: Spawn `Player` from this device. Uses the device's `ShouldRespawnAlivePlayers` setting to control behavior when called on an alive player. If the device is not a valid spawn for that player, they will respawn from a valid spawn device, or from skydive if none are found.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawn `Player` from this device.
# Uses the device's `ShouldRespawnAlivePlayers` setting to control behavior when called on an alive player.
# If the device is not a valid spawn for that player, they will respawn from a valid spawn device, or from skydive if none are found.
SpawnPlayer<public>(Player:player):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Player position → SpawnPlayer(P) → 1 second → position and distance to the device → Disable → Enable` → `before dist=102.987723 after dist=116.122606 sameChar=1`
- Partially verified (v44.00, in the editor): SpawnPlayer(P) on a living player only changed the distance from the pad from 103 to 116; they did not move to the pad (the same with fort_character)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawnplayer_example := class(creative_device):
    @editable
    Device:player_spawner_device = player_spawner_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人をこのスポナーから出現させる。
        if (Player := player[Agent]):
            Device.SpawnPlayer(Player)
```
