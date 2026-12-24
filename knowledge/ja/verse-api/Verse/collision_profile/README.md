# collision_profile

> 要約: 自分のチャンネル（Channel）と、相手のチャンネルごとの反応を返す関数（GetChannelInteraction）。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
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

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Channel` | `Channel<native><public>:collision_channel = external {}` | 所有するオブジェクトの衝突チャンネル。 |
| `GetChannelInteraction` | `GetChannelInteraction<native><public>:collision_channel_to_interaction = external {}` | 所有するオブジェクトが他のオブジェクトとどう相互作用するか。GetChannelInteraction は collision_channel を collision_interaction に対応付ける関数で、単純な if 文の並びとして実装できる。たとえばカメラ以外の全チャンネルをブロックする場合: BlockAllIgnoreCamera(Channel:collision_channel)<computes>:collision_interaction = if (CollisionChannels.camera[Channel]): return collision_interaction.Ignore return collision_interaction.Block MyProfile<public>:collision_profile = MakeCollisionProfile(CollisionChannels.dynamic, BlockAllIgnoreCamera) |

## 実機での挙動
- v44.00: `collision_sphere{} の既定の CollisionProfile（チャンネルと反応）` → `sphereDefault=[stationary] vsStationary=B vsDynamic=B`

## 仕様
- 2 つの体積の反応は、digest の説明どおり `Min(B.GetChannelInteraction(A.Channel), A.GetChannelInteraction(B.Channel))`。`Min` は列挙の順（Ignore < Overlap < Block）で、小さい方が勝つ。UEFN 実機の記録: `stationaryBlockAll vs dynamic=B`、`dynamicIgnoreAll vs stationary=I`。
- 8 つの定数は [CollisionProfiles](../CollisionProfiles/README.md)。`collision_sphere{}` などの既定の `CollisionProfile` は `StationaryBlockAll`（UEFN 実機の記録）。

## 例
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
