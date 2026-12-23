# item_spawner_device.GetTimeBetweenSpawns

> Summary: Returns the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has *Respawn Item on Timer* enabled (see `SetEnableRespawnTimer`)
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has *Respawn Item on Timer* enabled (see `SetEnableRespawnTimer`)
GetTimeBetweenSpawns<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; read back a typical value and a negative value (negative becomes 0)): `Defaults of GetTimeBetweenSpawns and GetEnableRespawnTimer → SetTimeBetweenSpawns(4), (-1) → SetEnableRespawnTimer(inverted) → read back → restore` → `time0=10.000000 set4=4.000000 setNeg=0.000000 respawn0=1 toggled=0`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# *Respawn Item on Timer*が有効なとき、アイテムが取られてから次がスポーンするまでの*Time Between Spawns*（秒）を返す。
gettimebetweenspawns_example := class(creative_device):
    @editable
    Target:item_spawner_device = item_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetTimeBetweenSpawns()
        Print("GetTimeBetweenSpawns の値: {Value}")
```
