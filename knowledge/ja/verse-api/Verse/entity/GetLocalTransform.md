# entity.GetLocalTransform

> 要約: 親（または origin）基準の transform を返す。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Returns the local transform of this entity, in the case the entity does not have a transform_component it will return identity
(InEntity:entity).GetLocalTransform<native><public>()<transacts>:(/Verse.org/SpatialMath:)transform
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.GetLocalTransform(...)` と呼ぶ

## 実機での挙動
- v44.00: `シミュレーション entity 直下の entity の Local（Global = (5,6,7)）` → `(L=5.000000,U=6.000000,F=7.000000)`
- v44.00: `SetLocalTransform (5,6,7) してから GetLocalTransform と GetGlobalTransform を読む（Set の向きを逆にする）` → `local=(L=5.000000,U=6.000000,F=7.000000) global=(L=5.000000,U=6.000000,F=7.000000)` — 2方向目: Global (5,6,7) を置くと Local (5,6,7)

## 仕様
- Local の基準は、`SetOrigin` した origin があればその origin、無ければ親（digest の説明。UEFN 実機の記録は origin の位置が基準になっている）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 親から見た位置（Left 方向のずれ）
OffsetLeft(E:entity):float =
    E.GetLocalTransform().Translation.Left
```
