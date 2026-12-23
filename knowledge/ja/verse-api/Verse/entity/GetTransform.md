# entity.GetTransform

> 要約: entity のグローバル transform を返す（origin として使うための関数）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns the global transform of this entity so that it can be used directly as the origin of another entity. See `transform_component`.
GetTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(L=100,U=2000,F=300) に置いた entity と、ローカル (F=50) の子` → `get=(L=100.000000,U=2000.000000,F=300.000000) global=(L=100.000000,U=2000.000000,F=300.000000) child=(L=100.000000,U=2000.000000,F=350.000000)`
- 片側だけ確認（v44.00 実機）: `Yaw 90° と Scale 2 の entity / シーンに無い entity` → `rotDeg=90.000000 scaleF=2.000000 notInScene=(L=0.000000,U=0.000000,F=0.000000)`
- 片側だけ確認（v44.00 実機）: `回転と倍率つきの親 > 子: 子の Global を、Local * 親の Global の合成と手計算（倍率 → 回転 → 平行移動）で比べる。GetTransform は SetOrigin の前後で` → `byHand=1 byMul=1 rot=1 scale=2.000000 getTransform vs local=0[{Forward = 0.000000, Left = 114.000000, Up = 1012.000000}/{Forward = 7.000000, Left = 5.000000, Up = 6.000000}] hasOrigin=0`

## 仕様
- シーンに入っていない entity は単位 transform（UEFN 実機の記録: `notInScene=(0,0,0)`）。実装が GetGlobalTransform と同じなので、親や origin が無い扱いになる。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# GetGlobalTransform と同じ値
Where(E:entity):vector3 =
    E.GetTransform().Translation

# entity 自身を origin にして、F が E に追従する
Follow(F:entity, E:entity):void =
    F.SetOrigin(E)
```
