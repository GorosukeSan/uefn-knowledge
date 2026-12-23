# hiding_prop_device.EjectAllHiddenPlayers

> Summary: Eject all players hiding in this hiding prop. Returns an array of all players that were ejected.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Eject all players hiding in this hiding prop.
# Returns an array of all players that were ejected.
EjectAllHiddenPlayers<public>():[]player = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# この隠れ場所に隠れているすべてのプレイヤーを追い出し、追い出した`[]player`を返す。
ejectallhiddenplayers_example := class(creative_device):
    @editable
    Target:hiding_prop_device = hiding_prop_device{}

    OnBegin<override>()<suspends>:void =
        Players := Target.EjectAllHiddenPlayers()
        Print("EjectAllHiddenPlayers: {Players.Length} 人")
```
