# navigation_path_error

> Summary: Why `FindPath` returned no path. There are three derived types, one per reason, and you tell them apart by casting.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Navigation`

## How to use it
Take it from the `FindPath` result with `GetError[]`, then try `type[Error]` for each reason.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Navigation }

path_report_component<public> := class<final_super>(component):
    # Log why there is no path
    Report<public>(Goal:vector3):void =
        Result := Entity.FindPath(Entity.GetGlobalTransform().Translation, Goal)
        if (Error := Result.GetError[]):
            if (navigation_path_start_non_navigable_error[Error]):
                Print("the start is not walkable")
            else if (navigation_path_destination_non_navigable_error[Error]):
                Print("the destination is not walkable")
            else if (navigation_path_invalid_instigator_error[Error]):
                Print("the mover is not in the scene")
            else:
                Print("another reason")
```

| Derived type | Official description | What to check |
| --- | --- | --- |
| [navigation_path_start_non_navigable_error](../navigation_path_start_non_navigable_error/README.md) | No navigable point at the start | The start position, and the level's navmesh |
| [navigation_path_destination_non_navigable_error](../navigation_path_destination_non_navigable_error/README.md) | No navigable point at the destination | The destination |
| [navigation_path_invalid_instigator_error](../navigation_path_invalid_instigator_error/README.md) | The `entity` is gone or not in the scene | The `entity` you called `FindPath` on |

## Behavior and notes
In a level without a navmesh, every case we tried returned the start error (v44.00), including a destination 50 m up in the air and a call on an `entity` that was not in the scene. Do not decide the cause from the type alone; check for a navmesh first.

A destination that merely cannot be reached is not an error. You get a partial path instead (`CanReachDestination` on [navigation_path](../navigation_path/README.md)).

It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Why `FindPath` returned no path. Each subclass is one reason.
navigation_path_error<public> := class<abstract><computes><castable><epic_internal>:
```

## Related
- [entity.FindPath](../entity/FindPath.md)
