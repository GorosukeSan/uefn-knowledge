# collision_channel_to_interaction

> 要約: 「相手のチャンネルを受け取り、当たり方を返す関数」の型に付いた名前です。[collision_profile](../collision_profile/README.md)の`GetChannelInteraction`に入れる関数の形を決めています。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使い方
この名前を書くのは、当たり方の関数を引数で受け取りたいときくらいです。普段は、形の合う関数を書いて、そのまま`GetChannelInteraction`に渡します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }

# 当たり方の関数だけを変えて、動く物の設定を作る
MakeMovingProfile(React:collision_channel_to_interaction):collision_profile =
    collision_profile{Channel := CollisionChannels.dynamic{}, GetChannelInteraction := React}

BlockExceptCamera(Channel:collision_channel)<computes>:collision_interaction =
    if (CollisionChannels.camera[Channel]):
        collision_interaction.Ignore
    else:
        collision_interaction.Block

MakeCameraFriendlyProfile():collision_profile =
    MakeMovingProfile(BlockExceptCamera)
```

渡す関数には`<computes>`が必要です。変数を読んで当たり方を変える関数は渡せません。

## 宣言
```verse
# An alias for the function type used to map a collision_channel to a collision_interaction used by  collision_profile.
collision_channel_to_interaction<public> := type {_(:collision_channel)<computes>:collision_interaction}
```

## 関連
- [collision_interaction](../collision_interaction/README.md)
