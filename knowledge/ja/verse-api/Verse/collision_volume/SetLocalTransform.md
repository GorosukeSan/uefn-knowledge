# collision_volume.SetLocalTransform

> 要約: 体積の、持ち主（entity の component など）に対するローカル transform を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Set the transform of this volume in the space of its owner (usually a component on an entity)
SetLocalTransform<public>(NewLocalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `単体の collision_sphere に SetLocalTransform → GetLocalTransform` → `(L=1.000000,U=2.000000,F=3.000000)`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

Raise(Volume:collision_volume)<transacts>:void =
    # 持ち主の 100cm 上へずらす
    Volume.SetLocalTransform(transform{Translation := vector3{Up := 100.0}})
```
