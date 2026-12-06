# player_ui_slot

> Summary: `widget` creation configuration options.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# `widget` creation configuration options.
player_ui_slot<native><public> := struct:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ZOrder` | `ZOrder<native><public>:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}` | Controls `widget` rendering order. Greater values will be draw in front of lesser values. |
| `InputMode` | `InputMode<native><public>:ui_input_mode = external {}` | Controls `widget` input event consumption. |
