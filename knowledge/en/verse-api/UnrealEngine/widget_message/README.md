# widget_message

> Summary: Parameters for `event`s signalled by a `widget`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Parameters for `event`s signalled by a `widget`.
widget_message<native><public> := struct:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Player` | `Player<native><public>:player` | The `player` that triggered the `event`. |
| `Source` | `Source<native><public>:widget` | The `widget` that triggered the `event`. |
