# has_description

> Summary: Interface that provides descriptive names or text.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Presentation`

## Declaration
```verse
# Interface that provides descriptive names or text.
has_description<native><public> := interface:
    @editable
    # The display name of this entity.
    var Name<public>:message

    @editable
    # The full description of this entity.
    var Description<public>:message

    @editable
    # A shortened description of this entity.
    var ShortDescription<public>:message
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Name` `@editable` | `var Name<public>:message` | The display name of this entity. |
| `Description` `@editable` | `var Description<public>:message` | The full description of this entity. |
| `ShortDescription` `@editable` | `var ShortDescription<public>:message` | A shortened description of this entity. |
