# Verse.ToDiagnostic

> Summary: Makes any value printable to the log, as a [diagnostic](../diagnostic/README.md). It is for debugging.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
`"{Value}"` only works for numbers and a few other types. Use this to look inside an `entity`, a `struct` or an array.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Lists the components on an entity by their real type names
PrintComponents(Target:entity):void =
    for (Item : Target.GetComponents()):
        Print("component: " + ToDiagnostic(Item))
```

For an `entity` or `component` it shows the type name and where it is in the level. You can also see which derived class is really behind a `component` variable (v44.10).

## Behavior and notes
- The result is only for logging. You cannot turn it into a `string` or branch on its contents.
- Arrays and tuples look the same. Both `array{1, 2}` and `(1, 2)` print as `(1, 2)` (v44.10).

## Declaration
```verse
# Converts any Verse value into an opaque diagnostic message.
ToDiagnostic<native><public>(Value:any)<reads><predicts>:diagnostic
```

## Related
- [diagnostic](../diagnostic/README.md)
