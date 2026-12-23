# collision_channel_to_interaction

> 要約: collision_channel を受け取って collision_interaction を返す関数の型。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# An alias for the function type used to map a collision_channel to a collision_interaction used by  collision_profile.
collision_channel_to_interaction<public> := type {_(:collision_channel)<computes>:collision_interaction}
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `StationaryOverlapAll の GetChannelInteraction を変数に取り出して呼ぶ` → `overlapAll(stationary)=O overlapAll(dynamic)=O`

## 仕様
- UEFN 実機の記録: `StationaryOverlapAll` の `GetChannelInteraction` を変数に取り出して呼ぶと、stationary も dynamic も `O`。関数値を変数に入れて渡せる。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# dynamic だけ Block、あとは Overlap
DynamicOnlyBlocks(Channel:collision_channel)<computes>:collision_interaction =
    if (CollisionChannels.dynamic[Channel]):
        return collision_interaction.Block
    collision_interaction.Overlap

Func():collision_channel_to_interaction = DynamicOnlyBlocks
```
