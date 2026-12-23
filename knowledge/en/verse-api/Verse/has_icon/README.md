# has_icon

> Summary: Interface that provides an icon.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Assets`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Interface that provides an icon.
has_icon<native><public> := interface:
    @editable
    # A texture used as the 2D visual representation of this entity (e.g. an icon or portrait).
    var Icon<public>:texture
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Icon` `@editable` | `var Icon<public>:texture` | A texture used as the 2D visual representation of this entity (e.g. an icon or portrait). |
