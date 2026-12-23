# interactable_component.Start

> 要約: agent のインタラクトを開始する（StartedEvent）。v43.12 の実機では、Verse から呼ぶと InteractableDuration（長押し時間）が設定されていても待たずにその場で成功まで進み、SucceededEvent も出た。開始できなければ（Disable 中など）失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Attempt to start an interaction. Fails if the agent does not pass the CanInteract function.
Start<final><public>(Agent:agent)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーで Start[] → InteractingAgents の数` → `start=ok interacting=0`
- 片側だけ確認（v44.00 実機）: `長押しなしの component で Start[] → 0.1 秒後の InteractingAgents とイベント回数` → `start=ok interacting=0 started=1 succeeded=1 canceled=0`
- 片側だけ確認（v44.00 実機）: `長押し 2 秒の component で Start[] → 0.1 秒後と 2.3 秒後` → `start=ok interacting=0 started=1 succeeded=1 canceled=0 | after2.3s interacting=0 started=1 succeeded=1 canceled=0`

## 仕様
- digest の説明: インタラクトを開始する。agent が `CanInteract` を通らなければ失敗。通れば `OnStarted` が呼ばれる。`OnStarted` が失敗すれば `Start` も失敗し、変更は巻き戻る（UEFN 実機の記録）。
- v43 以降の実機では、長押し（`InteractableDuration`）が設定された `basic_interactable_component` でも、Verse からの `Start[]` は長押しを待たずにその場で成功まで進む。`InteractingAgents` は 0 のまま。
- プレイヤーが実際にインタラクトキーを押した場合の流れ（長押し・`InteractingAgents` に入る）は Verse の `Start` とは別経路で、このページの実機記録（Verse から呼んだ場合）とは挙動が異なりうる（未検証）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 開始できた agent の数
CountStarted(C:interactable_component, As:[]agent)<transacts>:int =
    var N:int = 0
    for (A : As, C.Start[A]):
        set N += 1
    N
```
