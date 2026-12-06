# fort_multi_trace_weapon_component

> Summary: The multi trace specific subtype of trace_weapon_component which adds multiple traces per shot properties
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Armory`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# The multi trace specific subtype of trace_weapon_component which adds multiple traces per shot properties
fort_multi_trace_weapon_component<native><public> := class<final_super><internal>(fort_trace_weapon_component):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BulletsPerShot` `@editable` | `var<private> BulletsPerShot<native><public>:int = external {}` | The number of bullets to fire per shot |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetBulletsPerShot](SetBulletsPerShot.md) |  |
