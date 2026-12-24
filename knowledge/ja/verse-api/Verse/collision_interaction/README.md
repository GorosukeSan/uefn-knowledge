# collision_interaction

> 要約: 2つの物が出会ったときの当たり方です。無視する、重なりだけ検出する、ぶつかって止まる、の3つがあります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使い方
[collision_profile](../collision_profile/README.md)の`GetChannelInteraction`が、相手のチャンネルごとにこの値を返します。

2つの物で設定が違うときは、弱い方に決まります。`Ignore`、`Overlap`、`Block`の順に強くなるので、片方が`Block`でも、もう片方が`Ignore`なら無視です。止めたいのに止まらないときは、両方の設定を見てください。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }

# 動かない物では止まり、動く物とは重なる
GhostReaction(Channel:collision_channel)<computes>:collision_interaction =
    if (CollisionChannels.stationary[Channel]):
        collision_interaction.Block
    else:
        collision_interaction.Overlap
```

## 動きと注意点
v44.00では、`Ignore`だけを返す設定の形を渡しても、`FindOverlapHits`と`FindSweepHits`は相手を1件返しました。検索の結果から特定の相手を外したいときは、受け取ったあとに条件で絞ります。

## 宣言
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

## 値
| 値 | 意味 |
| --- | --- |
| `Ignore` | 互いに無視する |
| `Overlap` | 重なりは検出できるが、物理ではぶつからない |
| `Block` | 検出でき、物理でもぶつかる |
