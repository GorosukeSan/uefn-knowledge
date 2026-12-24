# showable

> Summary: The interface for things you can show or hide with a single variable, `Show`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
In v44.10, vehicles ([fort_vehicle](../../Fortnite/fort_vehicle/README.md)) and companions ([equipped_sidekick_component](../../Fortnite/equipped_sidekick_component/README.md)) implement it in Fortnite. It is a variable, not a function, so change it with `set`.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Hide it during a scene, and always bring it back even if canceled
HideFor(Target:showable, Seconds:float)<suspends>:void =
    set Target.Show = false
    defer:
        set Target.Show = true
    Sleep(Seconds)
```

If two calls overlap on the same target, the one that ends first shows it again.

Scene Graph meshes do not use this type. Switch `Visible` on the `mesh_component` instead.

## Declaration
```verse
# Implemented by classes whose instances can change visibility to be shown or hidden.
showable<native><public> := interface:
    # Set this value to hide or show the class.
    var Show<public>:logic
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Show` | `logic` | `true` shows it, `false` hides it |
