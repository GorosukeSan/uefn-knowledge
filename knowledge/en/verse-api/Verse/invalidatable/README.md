# invalidatable

> Summary: The interface for things that can disappear while you hold them. `IsValid[]` tells you whether one is still usable.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
`creative_prop` implements it. You need it when code keeps a prop in a variable and touches it some time later, because other code may have called `Dispose()` in between.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

prop_pool := class:
    var Props:[]creative_prop = array{}

    # Drop the ones that are gone and return the rest
    Refresh():[]creative_prop =
        Alive := for (Prop : Props, Prop.IsValid[]):
            Prop
        set Props = Alive
        Alive
```

Filtering by `IsValid[]` before use keeps removed objects from piling up in the array.

## Behavior and notes
`IsValid[]` fails from the moment `Dispose()` has been called, and calling `Dispose()` again changes nothing (v44.00).

## Declaration
```verse
# Implemented by classes whose instances can become invalid at runtime.
invalidatable<native><public> := interface(disposable):
    # Succeeds if this object is still valid.
    IsValid<public>()<transacts><decides>:void
```

## Functions
| Function | Description |
| --- | --- |
| `IsValid` | Succeeds if the object is still valid |
| `Dispose` | Inherited from [disposable](../disposable/README.md). Cleans the object up |

## Related
- [creative_prop](../../Fortnite/creative_prop/README.md)
