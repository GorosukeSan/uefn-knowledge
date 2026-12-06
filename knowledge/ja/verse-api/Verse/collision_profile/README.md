# collision_profile

> 要約: 自分のチャンネル（Channel）と、相手のチャンネルごとの反応を返す関数（GetChannelInteraction）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# A collision profile determines how a volume interacts with other volumes for Overlap queries, Sweep queries, and physics simulation. When two volumes are being tested to see how they interact, the algorithm looks like this:
# GetInteraction(A:collision_profile, B:collision_profile):collision_interaction =
# InteractionA = B.GetChannelInteraction(A.Channel)
# InteractionB = A.GetChannelInteraction(B.Channel)
# return Min(InteractionA, InteractionB)
collision_profile<native><public> := class<concrete>:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Channel` | `Channel<native><public>:collision_channel = external {}` | The collision channel for the owning object. |
| `GetChannelInteraction` | `GetChannelInteraction<native><public>:collision_channel_to_interaction = external {}` | How the owning object should interact with other objects.GetChannelInteraction is a function which maps a collision_channel to a collision_interaction. It can b |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `collision_sphere{} の既定の CollisionProfile（チャンネルと反応）` → `sphereDefault=[stationary] vsStationary=B vsDynamic=B`
