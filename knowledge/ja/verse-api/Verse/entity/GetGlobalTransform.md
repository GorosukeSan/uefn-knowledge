# entity.GetGlobalTransform

> 要約: ワールド空間の transform を返す。transform_component が無ければ単位 transform（または親のもの）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Returns the global transform of this entity, in the case the entity does not have a transform_component it will return the transform of the first parent that has a transform. From <predicts> code on a client, a transform that follows an origin other than an entity, itself or through an ancestor, refuses the read: a resimulation never rewinds what such an origin follows.
(InEntity:entity).GetGlobalTransform<native><public>()<transacts><predicts>:(/Verse.org/SpatialMath:)transform
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.GetGlobalTransform(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `entity{} の GetGlobalTransform().Translation` → `(L=0.000000,U=0.000000,F=0.000000)`
- 確認済み（v44.00 実機、倍率 → 回転 → 平行移動の手計算と、Local * 親の Global の合成の両方と一致）: `回転と倍率つきの親 > 子: 子の Global を、Local * 親の Global の合成と手計算（倍率 → 回転 → 平行移動）で比べる。GetTransform は SetOrigin の前後で` → `byHand=1 byMul=1 rot=1 scale=2.000000 getTransform vs local=0[{Forward = 0.000000, Left = 114.000000, Up = 1012.000000}/{Forward = 7.000000, Left = 5.000000, Up = 6.000000}] hasOrigin=0`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 世界座標の高さ（Up）を読む
HeightOf(E:entity):float =
    E.GetGlobalTransform().Translation.Up

# 位置だけ差し替える（回転・スケールは保つ）
MoveTo(E:entity, P:vector3):void =
    var T:transform = E.GetGlobalTransform()
    set T.Translation = P
    E.SetGlobalTransform(T)
```
