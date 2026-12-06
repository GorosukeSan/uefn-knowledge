# has_description

> Summary: Interface that provides descriptive names or text.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Presentation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Interface that provides descriptive names or text.
has_description<native><public> := interface:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Name` `@editable` | `var Name<public>:message` | The display name of this entity. |
| `Description` `@editable` | `var Description<public>:message` | The full description of this entity. |
| `ShortDescription` `@editable` | `var ShortDescription<public>:message` | A shortened description of this entity. |
