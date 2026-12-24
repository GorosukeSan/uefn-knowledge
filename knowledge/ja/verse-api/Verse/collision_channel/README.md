# collision_channel

> 要約: 体積の種類（CollisionChannels の stationary / dynamic / avatar / visibility / camera / physics）。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Every volume has a collision channel as part of its collision_profile. It is used to determine how two volumes interact. See collision_profile.
collision_channel<native><public> := class<concrete><epic_internal>:
```

## 実機での挙動
- v44.00: `CollisionProfiles の各 Channel の種類` → `channels=stationary stationary stationary dynamic dynamic dynamic stationary visibility `

## 仕様
- `CollisionProfiles` の 8 つの定数が使うチャンネルは 3 種類だけ: stationary（3 + `StationaryBlockVisible`）、dynamic（3）、visibility（`VisibilityOverlapAll`）（UEFN 実機の記録: `channels=stationary stationary stationary dynamic dynamic dynamic stationary visibility`）。`avatar` / `camera` / `physics` を自分のチャンネルにする定数は無い。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# camera チャンネルかどうか
IsCamera(Channel:collision_channel):logic =
    if (CollisionChannels.camera[Channel]) then true else false
```

## 関連
- [CollisionChannels](../CollisionChannels/README.md)
