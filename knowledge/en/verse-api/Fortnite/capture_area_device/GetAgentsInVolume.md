# capture_area_device.GetAgentsInVolume

> Summary: Returns an array of agents that are currently occupying the Capture Area.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns an array of agents that are currently occupying the Capture Area.
GetAgentsInVolume<public>()<reads>:[]agent = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Count from GetAgentsInVolume and the number of players` → `count=0 players=1` (the player was far from the device; moved next to it and taken again)
- Partially verified (v44.00, in the editor): `Offset the first player from the area center by (0.0,0.0,150.0), TeleportTo, and read the count and IsInArea. Move back and read again` → `offset=(0.000000,0.000000,150.000000) teleported=true inside:[count=1 isIn(Mover)=true isIn(Other)=true] returned=true after:[count=0 isIn(Mover)=false]`
- Partially verified (v44.00, in the editor): `TeleportTo the first player offset by (150.0,0.0,150.0) from the area center and read the count and IsInArea. Move back and read again` → `offset=(150.000000,0.000000,150.000000) teleported=true inside:[count=1 isIn(Mover)=true isIn(Other)=true] returned=true after:[count=0 isIn(Mover)=false]`
- Partially verified (v44.00, in the editor): `Offset the first player from the area center by (0.0,150.0,300.0), TeleportTo, and read the count and IsInArea. Move back and read again` → `offset=(0.000000,150.000000,300.000000) teleported=true inside:[count=1 isIn(Mover)=true isIn(Other)=true] returned=true after:[count=0 isIn(Mover)=false]`
<!-- CHK:BEGIN -->

## Notes
- `TeleportTo` to exactly the floor height at the center of the area failed. Shifting it up by 150 succeeded. When using it to test, send the target a little higher.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# エリアの中にいる agent の一覧を返す。
getagentsinvolume_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}

    OnBegin<override>()<suspends>:void =
        Agents := Target.GetAgentsInVolume()
        Print("GetAgentsInVolume: {Agents.Length} 人")
```
