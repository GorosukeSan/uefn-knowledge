# teleporter_device

> Summary: Moves players and props to another place in an instant. It works as a door that players walk into and as a destination your code calls.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when the destination should be an object in the level rather than coordinates. If the place changes, you only move the teleporter.

If you need to react differently when the move fails, `fort_character.TeleportTo[]` fits better, because the functions of this device report neither success nor failure ([choosing a teleport method](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)).

## How to use it
There are two functions, and they differ in where the player ends up.

| Function | Destination | Good for |
| --- | --- | --- |
| `Teleport(Agent)` | The place of this device | Moves with one fixed destination |
| `Activate(Agent)` | The target group set on this device | Doing the same as walking into the entrance. If the group has several teleporters, one of them is chosen |

This example sends the participants to different exits in turn when the start button is pressed.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

arena_start_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    Exits:[]teleporter_device = array{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{StartButton.InteractedWithEvent.Subscribe(OnStart)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnStart(Presser:agent):void =
        for:
            Index -> Player : GetPlayspace().GetPlayers()
            Exit := Exits[Mod[Index, Exits.Length]]
            Exit.IsEnabled[]
        do:
            Exit.Teleport(Player)
```

`Mod[Index, Exits.Length]` is the remainder of the index divided by the number of exits, so when there are more players than exits it starts again from the first one. With few exits, several players are sent to the same spot, so place about as many exits as players.

`IsEnabled[]` is in the clause because calling `Teleport` on a disabled teleporter silently does nothing. Written this way, a player assigned to a disabled exit does not move. If everyone must be moved, build an array of enabled exits first.

## Behavior and notes
- Calling `Teleport(Agent)` while the device was disabled left the player in place. After `Enable`, the player moved to the teleporter (v44.00). `Enable` and `Disable` are reflected in `IsEnabled[]` right away, within the same code.
- `Activate` on a teleporter without a linked destination did not move the player either (v44.00). If you only want to bring someone to a place, use `Teleport`.
- For a door that works both ways, call `ActivateLinkToTarget` on both the entrance and the exit. The digest also says both need it.
- Props can be moved too, in projects uploaded on v43.00 or later. Use `Teleport(Prop)` and `Activate(Prop)`, and receive `EnterPropEvent` and `TeleportPropEvent`. For props moved by physics, turn on *Allow Physics Props* in the Details panel.

## Declaration
```verse
# Customizable rift that allows `agent`s and `creative_props` to move instantly between locations. You can use this to move players around your island, or create multi-island experiences with teleporters that take players from one island to another.
teleporter_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Signaled when an `agent` enters this device.
    # Sends the `agent` that entered this device.
    EnterEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` emerges from this device.
    # Sends the `agent` that emerged from this device.
    TeleportedEvent<public>:listenable(agent) = external {}

    # Teleport `Agent` to the target group using this device.
    Activate<public>(Agent:agent):void = external {}

    # When a link is activated, the current destination teleporter will be able to bring the `agent` back to this origin teleporter. Both origin and destination teleporters need to have this activated to work as expected.
    ActivateLinkToTarget<public>():void = external {}

    # Deactivates any currently active Link. The current destination teleporter will no longer be able to return the agent to this origin teleporter.
    DeactivateLinkToTarget<public>():void = external {}

    # Resets the currently selected destination teleporter, and selects an eligible destination. If the target is a *Teleporter Group*, this may be another randomly chosen `teleporter_device` from that group.
    ResetLinkToTarget<public>():void = external {}

    # Teleport `Agent` to this device.
    Teleport<public>(Agent:agent):void = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Signaled when a 'creative_prop' enters this device.
    # Sends the 'creative_prop' that entered this device.
    EnterPropEvent<public>:listenable(creative_prop) = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Signaled when a `creative_prop` emerges from this device.
    # Sends the `creative_prop` that emerged from this device.
    TeleportPropEvent<public>:listenable(creative_prop) = external {}

    Enable<override>():void = external {}

    Disable<override>():void = external {}

    IsEnabled<override>()<transacts><decides>:void = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Teleport `Prop` to the target group using this device.
    Activate<public>(Prop:creative_prop):void = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Teleport `Prop` to this device.
    Teleport<public>(Prop:creative_prop):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `EnterEvent` | `listenable(agent)` | Signaled when an `agent` enters this device. Sends the `agent` that entered this device. |
| `TeleportedEvent` | `listenable(agent)` | Signaled when an `agent` emerges from this device. Sends the `agent` that emerged from this device. |
| `EnterPropEvent` | `listenable(creative_prop)` | Signaled when a 'creative_prop' enters this device. Sends the 'creative_prop' that entered this device. |
| `TeleportPropEvent` | `listenable(creative_prop)` | Signaled when a `creative_prop` emerges from this device. Sends the `creative_prop` that emerged from this device. |

## Functions
| Function | Description |
| --- | --- |
| `Activate` | Moves the `Agent` or `Prop` to the target group of this device. |
| `ActivateLinkToTarget` | When a link is activated, the current destination teleporter will be able to bring the `agent` back to this origin teleporter. Both origin and destination teleporters need to have this activated to work as expected. |
| `DeactivateLinkToTarget` | Deactivates any currently active Link. The current destination teleporter will no longer be able to return the agent to this origin teleporter. |
| `ResetLinkToTarget` | Resets the currently selected destination teleporter, and selects an eligible destination. If the target is a *Teleporter Group*, this may be another randomly chosen `teleporter_device` from that group. |
| `Teleport` | Moves the `Agent` or `Prop` to this device. |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `IsEnabled` | Succeeds if this device is enabled, fails otherwise. |

## Related
- [A two-way warp gate](../../../uefn/06_Samples/TeleportGate.md)
