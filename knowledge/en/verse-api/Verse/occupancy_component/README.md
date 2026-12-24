# occupancy_component

> Summary: A `component` that lets only one person use a thing at a time. It remembers who is using it and refuses others while it is taken.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
It suits things that can be "in use", such as a control panel or a counter.

A successful `Occupy[]` does not move or pose the person (v44.10). To seat someone, use a [chair_device](../../Fortnite/chair_device/README.md).

## How to use it
A control panel that whoever presses the button can use for 10 seconds. You pass the character's `entity`, not the `agent`.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Attach next to an interactable_component and an occupancy_component
control_panel_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if:
            Button := Entity.GetComponent[interactable_component]
            Occupancy := Entity.GetComponent[occupancy_component]
        then:
            loop:
                Agent := Button.SucceededEvent.Await()
                if (Body := Agent.GetFortCharacter[].GetEntity[]):
                    spawn{Use(Occupancy, Body)}

    Use(Occupancy:occupancy_component, Body:entity)<suspends>:void =
        if (Occupancy.Occupy[Body]):
            Print("operating")
            Sleep(10.0)
            Occupancy.Vacate()
        else:
            # The current user pressing again also ends up here
            Print("already in use")
```

The code does not check first; it decides by whether `Occupy[]` succeeds. The function meant for checking, `CanOccupy[]`, succeeded in v44.00 even while occupied or disabled, so you cannot rely on it.

Call `Vacate()` when done. Calling it when nobody is there does nothing, so cleanup code can call it unconditionally.

## Behavior and notes
- `Occupy[]` fails while it is in use or after `Disable()`.
- `Disable()` leaves the current user in place. Call `Vacate()` as well to remove them.
- It is enabled when created (v44.00).
- `OccupiedEvent` and `VacatedEvent` fire once for each `Occupy[]` and `Vacate()`. Visuals such as a lamp color can live in a separate `component` that subscribes to them.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# A component that lets its entity be occupied by one other entity, and possessed by that occupant's agent.
occupancy_component<native><public> := class<final_super>(possessable_component, enableable):
    # Enable this, allowing it to be occupied.
    Enable<native><override>():void

    # Disable this. A disabled occupancy_component cannot be occupied; an existing occupant is left alone.
    Disable<native><override>():void

    # Succeeds if this is enabled, fails if it's disabled.
    IsEnabled<native><override>()<transacts><decides>:void

    # The entity currently occupying this component.
    var<private> Occupant<native><final><public>:?entity = external {}

    # Clear the occupant. No-op when unoccupied.
    Vacate<final><public>()<transacts>:void = external {}

    # Occupies this with NewOccupant. Fails if this this component is disabled, already occupied.
    Occupy<final><public>(NewOccupant:entity)<transacts><decides>:void = external {}

    # Reports whether this component can be occupied, i.e. not disabled or already occupied.
    CanOccupy<public>(NewOccupant:entity)<decides><reads>:void = external {}

    # Fires when an occupant takes this. Payload is (this component, the occupant entity).
    OccupiedEvent<native><final><public>:listenable(tuple(occupancy_component, entity)) = external {}

    # Fires when an occupant leaves. Payload is (this component, the former occupant entity).
    VacatedEvent<native><final><public>:listenable(tuple(occupancy_component, entity)) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Occupant` | `?entity` | The `entity` using it, or `false` when free |
| `OccupiedEvent` | `listenable(tuple(occupancy_component, entity))` | Fires when someone takes it |
| `VacatedEvent` | `listenable(tuple(occupancy_component, entity))` | Fires when it is freed, with the former user |

## Functions
| Function | Description |
| --- | --- |
| `Occupy` | Takes it. Fails if it is in use or disabled |
| `Vacate` | Frees it. Does nothing when already free |
| `CanOccupy` | Meant to check whether it is free, but succeeded while occupied in v44.00 |
| `Enable` | Allows it to be taken |
| `Disable` | Stops new users from taking it |
| `IsEnabled` | Succeeds if it is enabled |

## Related
- [possessable_component](../possessable_component/README.md)
