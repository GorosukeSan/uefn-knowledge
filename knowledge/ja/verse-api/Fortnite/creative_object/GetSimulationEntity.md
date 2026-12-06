# creative_object.GetSimulationEntity

> 要約: この `creative_object` が動作している体験のルートにある simulation entity を返す。有効な SimulationEntity のない文脈では失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the simulation entity at the root of the experience this `creative_object` is operating within.
# * The simulation entity is the rootmost entity in an experience.
# * Fails if this `creative_object` is not operating in a context with a valid SimulationEntity.
(CreativeObject:creative_object).(/Fortnite.com/Devices:)GetSimulationEntity<native><public>()<transacts><decides>:entity
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `creative_object` の値に対して `X.GetSimulationEntity(...)` と呼ぶ
