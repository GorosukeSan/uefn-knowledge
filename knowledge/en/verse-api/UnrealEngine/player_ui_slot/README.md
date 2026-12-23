# player_ui_slot

> Summary: `widget` creation configuration options.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# `widget` creation configuration options.
player_ui_slot<native><public> := struct:
    # Controls `widget` rendering order. Greater values will be draw in front of lesser values.
    ZOrder<native><public>:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}

    # Controls `widget` input event consumption.
    InputMode<native><public>:ui_input_mode = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ZOrder` | `ZOrder<native><public>:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}` | Controls `widget` rendering order. Greater values will be draw in front of lesser values. |
| `InputMode` | `InputMode<native><public>:ui_input_mode = external {}` | Controls `widget` input event consumption. |

## Specification (declarations)
- A type with the same range as `canvas_slot.ZOrder` but a different meaning: this one is the front-back order within the whole screen (per-player `player_ui`), while `canvas_slot` is the order among the children of that canvas.
