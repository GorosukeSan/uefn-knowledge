# prop_manipulator_device

> Summary: Hides, shows and restores the health of props in an area or on a list, and empties or refills the resources players can harvest from them.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to remove placed props such as bridges and rocks during the game and bring them back. Fortnite's standard buildings and rocks do not disappear in a session when you use a sequencer visibility track, so this device is the way to switch them.

For objects you spawn or move one at a time in code, `Hide` and `Show` on `creative_prop` are enough.

## How to use it
A lever reveals a hidden bridge for ten seconds. Register the bridge props in the device's list of additional props to manipulate.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hidden_bridge_device := class(creative_device):

    @editable
    Lever:button_device = button_device{}

    # A device that lists only the bridge props
    @editable
    BridgeProps:prop_manipulator_device = prop_manipulator_device{}

    @editable
    VisibleSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        BridgeProps.HideProps()
        loop:
            Lever.InteractedWithEvent.Await()
            BridgeProps.ShowProps()
            Sleep(VisibleSeconds)
            BridgeProps.HideProps()
```

If you target props by zone, other props nearby disappear too. Registering only the ones you want is safer (section 3 of [Sequencer in sessions](../../../uefn/03_UI_Presentation/SequencerSessionBehavior.md)).

### Harvesting resources
To make any prop harvestable, turn on *Override Resources* in the Details panel. `ExhaustResources` empties the resources and `RestockResources` refills them. Harvesting sends `HarvestingEvent`, and using up the prop sends `ResourceDepletionEvent`; both pass the player who harvested. By default an empty prop refills by itself after 15 seconds. To control the timing from code, set *Resource Node Depletion Mode* to *Stay Empty*. For "comes back 30 seconds after it runs out", wait for `ResourceDepletionEvent`, `Sleep`, then call `RestockResources`.

To restore props at the start of a round, call `RestoreHealth`. To set the health itself, turn on *Modify Prop Health* and enter *Prop Health* in the Details panel.

## Behavior and notes
- The events are for what players do. Calling `ExhaustResources` from Verse did not send `ResourceDepletionEvent` (v44.00, with no prop in the area). Put the follow-up work right after your call.
- `DestroyedEvent` and the others send only the player, not the prop. Use separate devices if you need to tell props apart.

## Declaration
```verse
# Used to manipulate the properties of one or more props in a specified area (e.g. Visibility/Destructibility).
prop_manipulator_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when props affected by this device are damaged.
    # Sends the `agent` that damaged the prop.
    DamagedEvent<public>:listenable(agent) = external {}

    # Signaled when props affected by this device are destroyed.
    # Sends the `agent` that destroyed the prop.
    DestroyedEvent<public>:listenable(agent) = external {}

    # Signaled when prop resource nodes affected by this device are harvested.
    # Sends the `agent` that harvested resources from the prop.
    HarvestingEvent<public>:listenable(agent) = external {}

    # Signaled when prop resource nodes affected by this device are completely depleted of energy.
    # Sends the `agent` that depleted the prop's energy.
    ResourceDepletionEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Shows all props affected by this device.
    ShowProps<public>():void = external {}

    # Hides all props affected by this device.
    HideProps<public>():void = external {}

    # Empties the resources of all props affected by this device.
    ExhaustResources<public>():void = external {}

    # Restocks the resources of all props affected by this device.
    RestockResources<public>():void = external {}

    # Restores health of all props affected by this device.
    RestoreHealth<public>():void = external {}

    # Sets the *Override Resource* option to *Yes*.
    SetResourceOverridesActive<public>():void = external {}

    # Sets the *Override Resource* option to *No*.
    DisableResourceNodeOverrides<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `DamagedEvent` | `listenable(agent)` | Signaled when props affected by this device are damaged. Sends the `agent` that damaged the prop. |
| `DestroyedEvent` | `listenable(agent)` | Signaled when props affected by this device are destroyed. Sends the `agent` that destroyed the prop. |
| `HarvestingEvent` | `listenable(agent)` | Signaled when prop resource nodes affected by this device are harvested. Sends the `agent` that harvested resources from the prop. |
| `ResourceDepletionEvent` | `listenable(agent)` | Signaled when prop resource nodes affected by this device are completely depleted of energy. Sends the `agent` that depleted the prop's energy. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `ShowProps` | Shows all props affected by this device. |
| `HideProps` | Hides all props affected by this device. |
| `ExhaustResources` | Empties the resources of all props affected by this device. |
| `RestockResources` | Restocks the resources of all props affected by this device. |
| `RestoreHealth` | Restores health of all props affected by this device. |
| `SetResourceOverridesActive` | Sets the *Override Resource* option to *Yes*. |
| `DisableResourceNodeOverrides` | Sets the *Override Resource* option to *No*. |

## Related
- [Sequencer in sessions](../../../uefn/03_UI_Presentation/SequencerSessionBehavior.md)
- [Prop motion](../../../uefn/03_UI_Presentation/PropMotionPresentation.md)
