# collision_interaction

> Summary: How two objects react when they meet: ignore each other, detect the overlap only, or collide.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## How to use it
`GetChannelInteraction` on a [collision_profile](../collision_profile/README.md) returns one of these for each channel of the other side.

When the two sides disagree, the weaker one wins. From weak to strong the order is `Ignore`, `Overlap`, `Block`, so if one says `Block` and the other `Ignore`, they ignore each other. If something does not stop as expected, check both settings.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }

# Stops at static objects, overlaps moving ones
GhostReaction(Channel:collision_channel)<computes>:collision_interaction =
    if (CollisionChannels.stationary[Channel]):
        collision_interaction.Block
    else:
        collision_interaction.Overlap
```

## Behavior and notes
In v44.00, `FindOverlapHits` and `FindSweepHits` still returned one hit for a shape whose setting returned only `Ignore`. To leave certain objects out of a search, filter the results afterwards.

## Declaration
```verse
# Specifies how a collision volume pair should interact. See collision_profile.
collision_interaction<native><public> := enum:
    # The pair will not be detected by Overlap and Sweep queries. The pair will not collide in the physics simulation.
    Ignore
    # The pair will be detected by Overlap and Sweep queries. The pair will not collide in the physics simulation.
    Overlap
    # The pair will be detected by Overlap and Sweep queries. The pair will collide in the physics simulation.
    Block
```

## Values
| Value | Meaning |
| --- | --- |
| `Ignore` | They ignore each other |
| `Overlap` | The overlap can be detected, but they do not collide |
| `Block` | It can be detected, and they collide |
