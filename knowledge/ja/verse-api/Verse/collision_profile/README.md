# collision_profile

> 要約: 当たり判定の設定です。「自分はどの種類か」と「相手の種類ごとにどう当たるか」を1つにまとめています。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
先に[CollisionProfiles](../CollisionProfiles/README.md)の8つを見て、合う物が無いときだけ自分で作ります。

人が通れるかどうかを変えたいだけなら、この設定は使いません。メッシュの`Queryable`で切り替えます（[見えない壁を作る](../../../uefn/02_SceneGraphDesign/MeshCollision.md)）。

## 使い方
`GetChannelInteraction`には、相手のチャンネルを受け取って当たり方を返す関数を入れます。作った設定は、[collision_sphere](../collision_sphere/README.md)などの`CollisionProfile`に入れます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }

# カメラだけ通す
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

## 動きと注意点
- 2つの物の当たり方は、お互いの設定が返した値のうち弱い方です。順番は`Ignore`、`Overlap`、`Block`です。
- `collision_sphere{}`のように何も指定しないと、`StationaryBlockAll`と同じ設定になります（v44.00）。
- `FindSweepHits`に渡す形に入れても、当たる相手は変わりませんでした（v44.10）。`DynamicIgnoreAll`でも、特定のチャンネルだけを無視する自作の設定でも同じです。`FindOverlapHits`でも相手は絞れません（v44.00）。相手は、結果を受け取ってから条件で選びます（[レイキャストを飛ばす](../../../uefn/02_SceneGraphDesign/Raycast.md)）。
- 調べられる側のメッシュがすべてを無視する設定でも、`FindSweepHits`に渡した点は当たりました（v44.10）。当たらないようにするには、`Queryable`をfalseにします。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Channel` | `collision_channel` | 自分がどの種類か |
| `GetChannelInteraction` | `collision_channel_to_interaction` | 相手のチャンネルを受け取り、当たり方を返す関数 |

## 関連
- [collision_interaction](../collision_interaction/README.md)
- [CollisionChannels](../CollisionChannels/README.md)
- [レイキャストを飛ばす](../../../uefn/02_SceneGraphDesign/Raycast.md)
