# creative_object.GetSimulationEntity

> 要約: この `creative_object` が動作している体験のルートにある simulation entity を返す。有効な SimulationEntity のない文脈では失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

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

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 派生の creative_device（検証デバイス自身）で `検証デバイスの GetSimulationEntity[] と、OnBegin で取っておいた値` → `ok hasParent=0 sameAsCached=1`（creative_object そのものでは未確認）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 体験のルートにある simulation entity を返す。取れないと失敗する。
getsimulationentity_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Entity := Prop.GetSimulationEntity[]):
            Print("simulation entity が取れた")
        else:
            Print("simulation entity が無い")
```
