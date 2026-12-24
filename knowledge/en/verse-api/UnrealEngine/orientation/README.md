# orientation

> Summary: Chooses whether a [stack_box](../stack_box/README.md) lines up its items across (`Horizontal`, left to right) or down (`Vertical`, top to bottom).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

Use `Horizontal` for things on one line, such as an icon and its text, and `Vertical` for a list of items. For a table, build horizontal rows and stack them in a vertical `stack_box`.

Changing the direction also changes which space `Distribution` shares, from width to height. There is no value for the reverse direction, so change the order of the items instead ([stack_box_slot](../stack_box_slot/README.md)).

## Declaration
```verse
# Used by`widget` orientation modes.
orientation<native><public> := enum:
    # Orient `widget`s from left to right.
    Horizontal
    # Orient `widget`s from top to bottom.
    Vertical
```
