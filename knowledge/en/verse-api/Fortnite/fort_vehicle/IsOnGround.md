# fort_vehicle.IsOnGround

> Summary: Succeeds if this `fort_vehicle` is standing on ground.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Vehicles`

## Declaration
```verse
# Succeeds if this `fort_vehicle` is standing on ground.
IsOnGround<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; the opposite of IsInAir while stationary, just after lifting and after landing): `IsOnGround / IsInAir / IsInWater while stationary → 0.2 seconds after TeleportTo 10m up → 3 seconds after` → `rest ground=1 air=0 water=0 | teleport=1 dz=982.626826 ground=0 air=1 water=0 | after3s ground=1 air=0 water=0`

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_vehicle`が地面の上にあれば成功する（`<decides>`）。
isonground_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            if (Vehicle.IsOnGround[]):
                Print("IsOnGround が成功した")
            else:
                Print("IsOnGround が失敗した")
```
