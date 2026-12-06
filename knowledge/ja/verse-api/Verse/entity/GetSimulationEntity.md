# entity.GetSimulationEntity

> 要約: entity が属するシミュレーション entity（シーンの根）を返す。シーンに入っていない entity では失敗する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Returns the simulation entity parent for this entity.
# * The simulation entity is the rootmost entity in an experience.
# * Fails if this entity is not currently in the scene.
(InEntity:entity).GetSimulationEntity<native><public>()<transacts><decides>:entity
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.GetSimulationEntity(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シーン内の entity で GetSimulationEntity[]` → `same as device sim`
- 片側だけ確認（v44.00 実機）: `entity{} を作っただけ（どこにも追加していない）で GetSimulationEntity[]` → `fail`
- 片側だけ確認（v44.00 実機）: `シミュレーション entity 自身で GetSimulationEntity[]` → `self`
