# rarity_component

> Summary: Component that denotes the rarity of an entity.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Component that denotes the rarity of an entity.
rarity_component<native><public> := class<final_super>(component):
    # The rarity of this entity. An entity can have only one rarity.
    var Rarity<public>:rarity = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Rarity` | `var Rarity<public>:rarity = external {}` | The rarity of this entity. An entity can have only one rarity. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |

## Specification
- Even after `RemoveFromParent` on an entity with `Rarity` set to `epic_rarity`, `Rarity` still reads `epic` (UEFN editor record: `rarityAfterRemove=epic inScene=false`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Whether the held entity is epic or higher
IsEpicOrBetter(E:entity)<decides><reads>:epic_rarity =
    epic_rarity[E.GetComponent[rarity_component].Rarity]

# Assign a rarity (AddComponents is no_rollback, so call it inside an ordinary function)
Mark(E:entity):void =
    E.AddComponents(array{rarity_component{Entity := E, Rarity := rare_rarity{}}})
```
