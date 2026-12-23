# fort_weapon_component

> Summary: Base component for weapon related properties
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Armory`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `IsHolstered` | `var<private> IsHolstered<native><public>:logic = external {}` | Indicates whether the weapon is currently holstered |
| `HolsterChangedEvent` | `HolsterChangedEvent<native><final><public>:listenable(tuple()) = external {}` | Event that is signalled when the weapon holster state changes |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnAddedToScene](OnAddedToScene.md) |  |
