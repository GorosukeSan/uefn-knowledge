# fort_multi_trace_weapon_component

> Summary: The multi trace specific subtype of trace_weapon_component which adds multiple traces per shot properties
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Armory`

## Declaration
```verse
# The multi trace specific subtype of trace_weapon_component which adds multiple traces per shot properties
fort_multi_trace_weapon_component<native><public> := class<final_super><internal>(fort_trace_weapon_component):
    @editable_number(int) {MinValue := option {1}; MaxValue := option {20}}
    # The number of bullets to fire per shot
    var<private> BulletsPerShot<native><public>:int = external {}

    SetBulletsPerShot<native><public>(Val:int):void
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BulletsPerShot` `@editable` | `var<private> BulletsPerShot<native><public>:int = external {}` | The number of bullets to fire per shot |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetBulletsPerShot](SetBulletsPerShot.md) |  |
