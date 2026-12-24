# Verse.Join

> Summary: Connects the elements of an array with a separator between them. There are versions for `string` and `message`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
Use it to show a list on one line. The separator only goes between elements, so there is no trailing comma to remove.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Turns scores into "120 / 95 / 80"
FormatScores(Scores:[]int)<transacts>:string =
    Texts := for (Score : Scores):
        ToString(Score)
    Join(Texts, " / ")
```

## Behavior and notes
- An empty array gives an empty string, and a single element comes back without a separator.
- For text players see, joining an array of `message`s keeps it translatable. The `message` version needs a project uploaded with v41.00 or later.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
# Makes a `message` by concatenating `Separator` between the elements of `Messages`.
Join<native><public>(Messages:[]message, Separator:message)<transacts>:message

# Makes a `string` by concatenating `Separator` between the elements of `Strings`.
Join<native><public>(Strings:[]string, Separator:string)<computes><predicts>:string
```

## Related
- [ToString](ToString.md)
