# telekineticon_component

> Summary: The component of a tool that grabs and lifts things from a distance. You can change its reach and grip.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Items`

## When to use it
Use it for puzzles where players carry boxes to build steps, or games of throwing things around. Get this component from the tool's entity to change its values or learn what was grabbed.

## How to use it
This makes objects feel heavy: they follow slowly and slip away when they catch on something.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Items }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

heavy_grab_component := class<final_super>(component):

    OnSimulate<override>()<suspends>:void =
        if (Grabber := Entity.GetComponent[telekineticon_component]):
            set Grabber.HoldStiffness = 80.0
            set Grabber.BreakDistance = 150.0
            set Grabber.HoldPointType = telekineticon_hold_point.CenterOfMass
            loop:
                Grabber.GrabPropEvent.Await()
                race:
                    Grabber.DropPropEvent.Await()
                    block:
                        Grabber.BreakHoldPropEvent.Await()
                        Print("It slipped away")
```

The events deliver a `creative_prop`. To react only to your puzzle boxes, compare it with them.

## Behavior and notes
While nothing is held, both `GetHeldProp[]` and `Drop[]` fail (v44.00).

The initial values were 750 for the reach, 1250 for the grip and 500 for the break distance (v44.00).

As a guide for `HoldStiffness` with a 1 kg object: 1 drags it on the ground, 10 lifts it a little, 100 holds it with some wobble, and 1000 holds it nearly still. With `Inf`, collisions do not move it at all.

With `GrabRange` at 0 or below nothing can be grabbed, and with `Inf` anything on the island can. `BreakDistance` is the opposite: at 0 any contact makes it drop, and with `Inf` it never slips.

## Declaration
```verse
telekineticon_component<native><public> := class<final_super>(component):
    @editable
    # The distance, in cm, objects can be grabbed. If `0.0`, `NaN`, or a negative value is provided, there is no range. If `Inf` is provided, any object in the playspace can be affected.
    var GrabRange<public>:float = external {}

    @editable
    # The distance in front of the grabbing agent, in cm, the physical prop is held, along the agent`s forward vector. If false, the object stays where it was grabbed relative to the agent`s position. If `0.0`, `NaN`, or a negative value is provided, the object is held at a distance of `0.0` cm. If `Inf` is provided, the object is held at a distance as far as can be supported.
    var StartingGrabDistance<public>:?float = external {}

    @editable
    # The current distance, in cm, from the grabbing agent to the physical prop, along the agent`s forward vector. If false, no physical prop is currently being held. If set to false and a prop is being held, the prop is dropped. If `0.0`, `NaN`, or a negative value is provided, the object is held at a distance of `0.0` cm. If `Inf` is provided, the object is held at a distance as far as can be supported.
    var CurrentHoldDistance<public>:?float = external {}

    @editable
    # Determines where on the object the object is grabbed.
    var HoldPointType<public>:telekineticon_hold_point = external {}

    @editable
    # Determines the object`s rotation when grabbed.
    var HoldOrientationType<public>:telekineticon_hold_orientation = external {}

    @editable
    # The strength of the acceleration, in cm/second^2, that holds the physical prop. With a 1kg prop - ~`1.0` would allow the object to be dragged on the ground when the player moves. ~`10.0` causes the object to be lifted off the ground when pointing upwards, but up to a distance. ~`100.0` holds the object with some wobble. ~`1000.0` stiffly holds the object with very little wobble If `0.0`, `NaN`, or a negative value is provided, the value is clamped to `0.0`. If `Inf` is provided, the hold is rigid and forces do not affect the object being held.
    var HoldStiffness<public>:float = external {}

    @editable
    # The hold breaks when an applied force pushes the object past this distance, in cm, from its hold position.  Larger values will allow the object to be pushed around and spring back to its hold position.  If `0.0`, `NaN`, or a negative value is provided, any physical interaction will cause the object to be dropped.  If `Inf` is provided, the hold on the object cannot be broken.
    var BreakDistance<public>:float = external {}

    # If the item has a grabbed object, drop it. Fails if no object is being grabbed.
    (/Fortnite.com/Items/telekineticon_component:)Drop<native><public>()<transacts><decides>:void

    # Get the current object being grabbed. Fails if no object is being grabbed.
    GetHeldProp<native><public>()<transacts><decides>:creative_prop

    # Called when an object is grabbed. Provides the held `creative_prop`.
    GrabPropEvent<native><final><public>:listenable(creative_prop) = external {}

    # Called when a grabbed object is dropped. Provides the dropped `creative_prop`.
    DropPropEvent<native><final><public>:listenable(creative_prop) = external {}

    # Called when the hold on a grabbed object is broken by forces being applied to it.  Provides the `creative_prop` that is no longer being grabbed.
    BreakHoldPropEvent<native><final><public>:listenable(creative_prop) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `GrabRange` | `float` | How far away it can grab, in cm. |
| `StartingGrabDistance` | `?float` | Distance at which a grabbed object is held, in cm. `false` keeps the distance it was grabbed at. |
| `CurrentHoldDistance` | `?float` | Current hold distance in cm, or `false` when holding nothing. Setting `false` lets go. |
| `HoldPointType` | `telekineticon_hold_point` | Where on the object to hold ([telekineticon_hold_point](../telekineticon_hold_point/README.md)). |
| `HoldOrientationType` | `telekineticon_hold_orientation` | Orientation while held ([telekineticon_hold_orientation](../telekineticon_hold_orientation/README.md)). |
| `HoldStiffness` | `float` | How firmly it holds. |
| `BreakDistance` | `float` | The hold breaks when pushed farther than this from the hold position, in cm. |
| `GrabPropEvent` | `listenable(creative_prop)` | Fires when something is grabbed. |
| `DropPropEvent` | `listenable(creative_prop)` | Fires when it is dropped. |
| `BreakHoldPropEvent` | `listenable(creative_prop)` | Fires when force breaks the hold. |

## Functions
| Function | Description |
| --- | --- |
| `Drop` | Lets go. Fails if nothing is held. |
| `GetHeldProp` | Returns the held object. Fails if nothing is held. |
