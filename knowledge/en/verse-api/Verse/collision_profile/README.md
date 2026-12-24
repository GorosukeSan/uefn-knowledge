# collision_profile

> Summary: A collision setting. It combines which group you belong to with how you react to each other group.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Look at the eight in [CollisionProfiles](../CollisionProfiles/README.md) first and build your own only when none fits.

You do not need this just to let people walk through something. Switch `Queryable` on the mesh instead ([collision of meshes](../../../uefn/02_SceneGraphDesign/MeshCollision.md)).

## How to use it
Put a function in `GetChannelInteraction` that takes the other side's channel and returns the reaction. The finished setting goes in `CollisionProfile` on a shape such as [collision_sphere](../collision_sphere/README.md).

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }

# Lets only the camera through
IgnoreCamera(Channel:collision_channel)<computes>:collision_interaction =
    if (CollisionChannels.camera[Channel]):
        collision_interaction.Ignore
    else:
        collision_interaction.Block

MakeGlassSphere(RadiusCentimeters:float):collision_sphere =
    Glass := collision_profile:
        Channel := CollisionChannels.stationary{}
        GetChannelInteraction := IgnoreCamera
    collision_sphere{Radius := RadiusCentimeters, CollisionProfile := Glass}
```

## Behavior and notes
- How two objects react is the weaker of the two values their settings return, in the order `Ignore`, `Overlap`, `Block`.
- A shape created without one, such as `collision_sphere{}`, behaves like `StationaryBlockAll` (v44.00).
- On a shape passed to `FindSweepHits`, it did not change what was hit (v44.10). That was true for `DynamicIgnoreAll` and for custom settings that ignore only certain channels. It does not narrow down `FindOverlapHits` either (v44.00). Choose by condition after you get the results ([Casting a ray](../../../uefn/02_SceneGraphDesign/Raycast.md)).
- A point passed to `FindSweepHits` also hit a mesh whose own setting ignores everything (v44.10). Set `Queryable` to false to keep a mesh from being hit.

## Declaration
```verse
# A collision profile determines how a volume interacts with other volumes for Overlap queries, Sweep queries, and physics simulation. When two volumes are being tested to see how they interact, the algorithm looks like this:
# GetInteraction(A:collision_profile, B:collision_profile):collision_interaction =
# InteractionA = B.GetChannelInteraction(A.Channel)
# InteractionB = A.GetChannelInteraction(B.Channel)
# return Min(InteractionA, InteractionB)
collision_profile<native><public> := class<concrete>:
    # The collision channel for the owning object.
    Channel<native><public>:collision_channel = external {}

    # How the owning object should interact with other objects.GetChannelInteraction is a function which maps a collision_channel to a collision_interaction. It can be implemented as an simple sequence of if statements. For example, to block all channels except camera:
    #     BlockAllIgnoreCamera(Channel:collision_channel)<computes>:collision_interaction =
    #         if (CollisionChannels.camera[Channel]):
    #             return collision_interaction.Ignore
    #         return collision_interaction.Block
    #     MyProfile<public>:collision_profile = MakeCollisionProfile(CollisionChannels.dynamic, BlockAllIgnoreCamera)
    GetChannelInteraction<native><public>:collision_channel_to_interaction = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Channel` | `collision_channel` | Which group this object belongs to |
| `GetChannelInteraction` | `collision_channel_to_interaction` | Function that takes the other side's channel and returns the reaction |

## Related
- [collision_interaction](../collision_interaction/README.md)
- [CollisionChannels](../CollisionChannels/README.md)
- [Casting a ray](../../../uefn/02_SceneGraphDesign/Raycast.md)
