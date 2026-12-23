# collision_profile

> Summary: A collision profile determines how a volume interacts with other volumes for Overlap queries, Sweep queries, and physics simulation. When two volumes are being tested to see how they interact, the algorithm looks like this: GetInteraction(A:collision_profile, B:collision_profile):collision_interaction = InteractionA = B.GetChannelInteraction(A.Channel) InteractionB = A.GetChannelInteraction(B.Channel) return Min(InteractionA, InteractionB)
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Channel` | `Channel<native><public>:collision_channel = external {}` | The collision channel for the owning object. |
| `GetChannelInteraction` | `GetChannelInteraction<native><public>:collision_channel_to_interaction = external {}` | How the owning object should interact with other objects.GetChannelInteraction is a function which maps a collision_channel to a collision_interaction. It can b |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default CollisionProfile of collision_sphere{} (channel and responses)` → `sphereDefault=[stationary] vsStationary=B vsDynamic=B`

## Specification
- The response of 2 volumes is `Min(B.GetChannelInteraction(A.Channel), A.GetChannelInteraction(B.Channel))`, as the digest describes. `Min` is in enum order (Ignore < Overlap < Block), and the smaller wins. UEFN editor record: `stationaryBlockAll vs dynamic=B`, `dynamicIgnoreAll vs stationary=I`.
- The 8 constants are in [CollisionProfiles](../CollisionProfiles/README.md). The default `CollisionProfile` of `collision_sphere{}` and others is `StationaryBlockAll` (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# camera チャンネル以外すべてを Overlap にするプロファイル
OverlapExceptCamera(Channel:collision_channel)<computes>:collision_interaction =
    if (CollisionChannels.camera[Channel]):
        return collision_interaction.Ignore
    collision_interaction.Overlap

MyProfile():collision_profile =
    collision_profile{Channel := CollisionChannels.dynamic{}, GetChannelInteraction := OverlapExceptCamera}
```
