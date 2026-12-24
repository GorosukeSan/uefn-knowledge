# CollisionChannels

> 要約: 当たり判定で「相手は何の仲間か」を分ける6種類の型。`collision_profile`を自分で作るときに使う。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/CollisionChannels`

## 使いどころ
「動く物だけ止めたい」「カメラだけ通したい」のように、相手によって当たり方を変えたいときに使います。

全部に同じ当たり方をさせるだけなら、[CollisionProfiles](../CollisionProfiles/README.md)にできあいの設定が8つあります。まずそちらを見て、合う物が無いときに自分で組んでください。

## 使い方
チャンネルは2つの場面で出てきます。1つは、自分がどの仲間かを決めるとき。もう1つは、相手がどの仲間かを調べるときです。調べるときは、`CollisionChannels.dynamic[Channel]`のようにキャストします。

```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 動く物だけを止めて、ほかは通す当たり方
BlockOnlyDynamic(Channel:collision_channel)<computes>:collision_interaction =
    if (CollisionChannels.dynamic[Channel]):
        return collision_interaction.Block
    collision_interaction.Ignore

DynamicStopper():collision_profile =
    collision_profile{Channel := CollisionChannels.stationary{}, GetChannelInteraction := BlockOnlyDynamic}
```
（型チェック済み・v44.10）

作った設定は、`collision_sphere`などの`CollisionProfile`に入れます。返す値は、無視する`Ignore`、重なりだけ見る`Overlap`、止める`Block`の3つです。

## 種類
| 名前 | 分かっていること |
| --- | --- |
| `stationary` | `Stationary`で始まるできあいの設定が、自分のチャンネルに使う |
| `dynamic` | `Dynamic`で始まるできあいの設定が、自分のチャンネルに使う |
| `visibility` | `VisibilityOverlapAll`が使う。見えるかどうかを調べる用途 |
| `camera` | カメラだけ通す、という例がdigestに載っている |
| `avatar` | digestに説明は無い |
| `physics` | digestに説明は無い |

種類は今のところこの6つだけで、自分では足せません。

## 動きと注意点
当たり方は、両方の設定の弱い方で決まります。こちらが`Block`でも、相手が`Ignore`なら素通りです。思ったように止まらないときは、相手の設定も確かめてください。

できあいの8つの設定が自分のチャンネルに使っているのは、`stationary`・`dynamic`・`visibility`だけでした（v44.00）。

人が止まる壁を作りたい場合は、これではなくmeshを使います（[MeshCollision](../../../uefn/02_SceneGraphDesign/MeshCollision.md)）。`collision_sphere`などの形は、調べるときの範囲で、壁にはなりません。

## 宣言
```verse
stationary<native><public> := class(collision_channel):
dynamic<native><public> := class(collision_channel):
avatar<native><public> := class(collision_channel):
visibility<native><public> := class(collision_channel):
camera<native><public> := class(collision_channel):
physics<native><public> := class(collision_channel):
```

## 関連
- [collision_channel](../collision_channel/README.md)
- [collision_profile](../collision_profile/README.md)
