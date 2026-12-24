# fort_weapon_component

> Summary: The part shared by every kind of gun. Use it to check whether the weapon is out or put away.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## When to use it
Use it to light something up when the weapon is drawn, or to pause an effect while it is put away. Get it from a component of your own on the weapon's entity. This example lights the lamps placed under the weapon only while it is drawn.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

holster_light_component := class<final_super>(component):

    OnSimulate<override>()<suspends>:void =
        if (Weapon := Entity.GetComponent[fort_weapon_component]):
            loop:
                # Match the current state, then wait for the next change
                for (Light : Entity.FindDescendantComponents(sphere_light_component)):
                    if (Weapon.IsHolstered?):
                        Light.Disable()
                    else:
                        Light.Enable()
                Weapon.HolsterChangedEvent.Await()
```

To change damage or fire rate, get the derived [fort_trace_weapon_component](../fort_trace_weapon_component/README.md).

## Behavior and notes
The event does not carry the state, so read `IsHolstered` after it arrives. A `pistol_template` placed in the scene with no owner kept `IsHolstered` at `false` (v44.00), so it does not tell you that nobody holds the weapon.

You cannot subclass this type or add it yourself. If `GetComponent[fort_weapon_component]` fails, the weapon has no component for firing.

## Declaration
```verse
# Base component for weapon related properties
fort_weapon_component<native><public> := class<abstract><final_super><internal>(component):
    OnAddedToScene<native><override>():void

    # Indicates whether the weapon is currently holstered
    var<private> IsHolstered<native><public>:logic = external {}

    # Event that is signalled when the weapon holster state changes
    HolsterChangedEvent<native><final><public>:listenable(tuple()) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `IsHolstered` | `logic` | `true` while the weapon is put away. |
| `HolsterChangedEvent` | `listenable(tuple())` | Fires when the weapon is put away or drawn. |

## Functions
| Function | Description |
| --- | --- |
| `OnAddedToScene` | Called by the engine. |
