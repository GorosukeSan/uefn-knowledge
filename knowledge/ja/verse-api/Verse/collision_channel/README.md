# collision_channel

> 要約: 体積の種類（CollisionChannels の stationary / dynamic / avatar / visibility / camera / physics）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Every volume has a collision channel as part of its collision_profile. It is used to determine how two volumes interact. See collision_profile.
collision_channel<native><public> := class<concrete><epic_internal>:
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `CollisionProfiles の各 Channel の種類` → `channels=stationary stationary stationary dynamic dynamic dynamic stationary visibility `
