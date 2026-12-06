# telekineticon_component

> Summary: telekineticon_component
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Items`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
telekineticon_component<native><public> := class<final_super>(component):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `GrabRange` `@editable` | `var GrabRange<public>:float = external {}` | The distance, in cm, objects can be grabbed. If `0.0`, `NaN`, or a negative value is provided, there is no range. If `Inf` is provided, any object in the playsp |
| `StartingGrabDistance` `@editable` | `var StartingGrabDistance<public>:?float = external {}` | The distance in front of the grabbing agent, in cm, the physical prop is held, along the agent`s forward vector. If false, the object stays where it was grabbed |
| `CurrentHoldDistance` `@editable` | `var CurrentHoldDistance<public>:?float = external {}` | The current distance, in cm, from the grabbing agent to the physical prop, along the agent`s forward vector. If false, no physical prop is currently being held. |
| `HoldPointType` `@editable` | `var HoldPointType<public>:telekineticon_hold_point = external {}` | Determines where on the object the object is grabbed. |
| `HoldOrientationType` `@editable` | `var HoldOrientationType<public>:telekineticon_hold_orientation = external {}` | Determines the object`s rotation when grabbed. |
| `HoldStiffness` `@editable` | `var HoldStiffness<public>:float = external {}` | The strength of the acceleration, in cm/second^2, that holds the physical prop. With a 1kg prop - ~`1.0` would allow the object to be dragged on the ground when |
| `BreakDistance` `@editable` | `var BreakDistance<public>:float = external {}` | The hold breaks when an applied force pushes the object past this distance, in cm, from its hold position.  Larger values will allow the object to be pushed aro |
| `GrabPropEvent` | `GrabPropEvent<native><final><public>:listenable(creative_prop) = external {}` | Called when an object is grabbed. Provides the held `creative_prop`. |
| `DropPropEvent` | `DropPropEvent<native><final><public>:listenable(creative_prop) = external {}` | Called when a grabbed object is dropped. Provides the dropped `creative_prop`. |
| `BreakHoldPropEvent` | `BreakHoldPropEvent<native><final><public>:listenable(creative_prop) = external {}` | Called when the hold on a grabbed object is broken by forces being applied to it.  Provides the `creative_prop` that is no longer being grabbed. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Drop](Drop.md) | If the item has a grabbed object, drop it. Fails if no object is being grabbed. |
| [GetHeldProp](GetHeldProp.md) | Get the current object being grabbed. Fails if no object is being grabbed. |
