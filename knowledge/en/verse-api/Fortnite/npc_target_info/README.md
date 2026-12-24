# npc_target_info

> Summary: What an NPC knows about one target: who it is, whether it is in view, friend or enemy, and where it was last seen.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## How to use it
You get it from [npc_awareness_component](../npc_awareness_component/README.md). This picks the closest enemy that is in view.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Fortnite.com/Teams }
using { /Verse.org/SpatialMath }

# Fails when no enemy is in view
NearestVisibleEnemy(Awareness:npc_awareness_component, From:vector3)<transacts><decides>:npc_target_info =
    var Nearest:?npc_target_info = false
    var NearestDistance:float = Inf
    for:
        Info : Awareness.DetectedTargets
        Info.HasLineOfSight?
        Info.Attitude = team_attitude.Hostile
        TargetDistance := Distance(From, Info.LastKnownPosition)
        TargetDistance < NearestDistance
    do:
        set Nearest = option{Info}
        set NearestDistance = TargetDistance
    Nearest?
```

A target stays in the list for a while after `HasLineOfSight` turns `false`. To send the NPC after someone who hid, use `LastKnownPosition` as the destination.

## Behavior and notes
The values change over time. Subscribe to `OnUpdateEvent` to know when they do.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# Information about a perceived target.
npc_target_info<native><public> := class<epic_internal>:
    # The entity that was detected.
    Target<native><public>:entity

    # True if the target can be seen.
    var<private> HasLineOfSight<native><public>:logic

    # Attitude toward this target.
    var<private> Attitude<native><public>:team_attitude

    # Last known position of this target.
    var<private> LastKnownPosition<public>:(/Verse.org/SpatialMath:)vector3 = external {}

    OnUpdateEvent<native><public>:listenable(tuple()) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Target` | `entity` | The target |
| `HasLineOfSight` | `logic` | `true` while the target is in view |
| `Attitude` | `team_attitude` | Friendly, neutral or hostile |
| `LastKnownPosition` | `vector3` | The last known position |
| `OnUpdateEvent` | `listenable(tuple())` | The information changed |

## Related
- [npc_awareness_component](../npc_awareness_component/README.md)
- [team_attitude](../team_attitude/README.md)
