# fort_weapon_component

> Summary: Base component for weapon related properties
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Armory`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Base component for weapon related properties
fort_weapon_component<native><public> := class<abstract><final_super><internal>(component):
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
