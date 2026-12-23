# collision_volume.GetLocalTransform

> 要約: 体積のローカル transform を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Get the transform of this volume in the space of its owner (usually a component on an entity)
GetLocalTransform<public>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `作っただけの collision_box の GetLocalTransform` → `(L=0.000000,U=0.000000,F=0.000000) scale=(L=1.000000,U=1.000000,F=1.000000)`

## 仕様
- 実機: 作っただけの `collision_box` の `GetLocalTransform` は位置 `(0, 0, 0)`、スケール `(1, 1, 1)`。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

Offset(Volume:collision_volume)<transacts>:vector3 =
    # 持ち主から見た体積の位置
    Volume.GetLocalTransform().Translation
```
