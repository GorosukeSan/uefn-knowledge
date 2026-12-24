# component.OnSimulate

> Summary: Holds the work a component does while it is running. It is `<suspends>`, so it can loop while waiting with `Sleep` and `Await`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

It stops automatically when the component is removed. Not having to write your own stop mechanism is what makes it easier than running something separately with `spawn`.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Goes on a platform entity. Makes it appear and disappear repeatedly
blinking_platform_component<public> := class<final_super>(component):
    @editable
    SolidSeconds:float = 3.0

    @editable
    GoneSeconds:float = 1.5

    OnSimulate<override>()<suspends>:void =
        Sleep(0.0)
        if (Mesh := Entity.GetComponent[mesh_component]):
            # Wherever it is stopped, leave the platform solid
            defer:
                SetSolid(Mesh, true)
            loop:
                SetSolid(Mesh, true)
                Sleep(SolidSeconds)
                SetSolid(Mesh, false)
                Sleep(GoneSeconds)

    SetSolid(Mesh:mesh_component, IsSolid:logic):void =
        set Mesh.Visible = IsSolid
        set Mesh.Queryable = IsSolid
```

The first `Sleep(0.0)` waits one frame so that neighboring components and descendants can finish their setup. If you `SendDown` or read another component's state without waiting, that component may not have started yet.

## Behavior and notes
When execution reaches the end, the function is finished. It does not repeat by itself, so to keep going, use a `loop`, and always put something that waits inside it.

It does start over from the top when the entity moves to another parent, or when an item is put into an inventory (v44.10). If you remember something like the original position at the start, make sure the second run does not overwrite it.

Cleanup can go in a `defer`. When the component stops, this `defer` runs first and `OnEndSimulation` after it. In sessions that do not use the Verse VM, however, a `defer` does not run if the function is stopped while waiting in a `race` or `sync` written directly in that same function (v44.10). Move the `race` into a separate function and call it.

Calling `RemoveFromParent()` on your own entity stops this function at that point.

## Declaration
```verse
# Called when the component begins simulating within the scene.
# * Use this to add asynchronous/suspends update logic for a component.
# * `OnBeginSimulation` is guaranteed to run before `OnSimulate`.
# * `OnSimulate` will be cancelled before `OnEndSimulation`
OnSimulate<native_callable><protected>()<suspends>:void = external {}
```

## Related
- [Cleanup with defer](../../../uefn/01_VerseLanguage/DeferCleanup.md)
- [Component lifecycle](../../../uefn/02_SceneGraphDesign/ComponentLifecycle.md)
