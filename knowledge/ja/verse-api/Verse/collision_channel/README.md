# collision_channel

> 要約: 当たり判定で、その物がどの種類に入るかを表す型です。実際に使うのは、[CollisionChannels](../CollisionChannels/README.md)にある6種類です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使い方
[collision_profile](../collision_profile/README.md)を自分で作るときに、2か所で出てきます。自分の種類を決めるときは`CollisionChannels.dynamic{}`と書き、相手の種類を調べるときは`CollisionChannels.dynamic[Channel]`とキャストします。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }

# 動く物かどうか
IsMoving(Channel:collision_channel)<computes><decides>:void =
    CollisionChannels.dynamic[Channel]
```

## 動きと注意点
[CollisionProfiles](../CollisionProfiles/README.md)の8つの設定が自分のチャンネルに使っているのは、`stationary`、`dynamic`、`visibility`の3つだけです。`camera`、`avatar`、`physics`に入れたい場合は、自分で`collision_profile`を作ります。

この型を継承して、新しいチャンネルを増やすことはできません。

## 宣言
```verse
# Every volume has a collision channel as part of its collision_profile. It is used to determine how two volumes interact. See collision_profile.
collision_channel<native><public> := class<concrete><epic_internal>:
```

## 関連
- [collision_profile](../collision_profile/README.md)
