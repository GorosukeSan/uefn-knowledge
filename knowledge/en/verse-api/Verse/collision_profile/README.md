# collision_profile

> Summary: A collision profile determines how a volume interacts with other volumes for Overlap queries, Sweep queries, and physics simulation. When two volumes are being tested to see how they interact, the algorithm looks like this: GetInteraction(A:collision_profile, B:collision_profile):collision_interaction = InteractionA = B.GetChannelInteraction(A.Channel) InteractionB = A.GetChannelInteraction(B.Channel) return Min(InteractionA, InteractionB)
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# A collision profile determines how a volume interacts with other volumes for Overlap queries, Sweep queries, and physics simulation. When two volumes are being tested to see how they interact, the algorithm looks like this:
# GetInteraction(A:collision_profile, B:collision_profile):collision_interaction =
# InteractionA = B.GetChannelInteraction(A.Channel)
# InteractionB = A.GetChannelInteraction(B.Channel)
# return Min(InteractionA, InteractionB)
collision_profile<native><public> := class<concrete>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Channel` | `Channel<native><public>:collision_channel = external {}` | The collision channel for the owning object. |
| `GetChannelInteraction` | `GetChannelInteraction<native><public>:collision_channel_to_interaction = external {}` | How the owning object should interact with other objects.GetChannelInteraction is a function which maps a collision_channel to a collision_interaction. It can b |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default CollisionProfile of collision_sphere{} (channel and responses)` → `sphereDefault=[stationary] vsStationary=B vsDynamic=B`
