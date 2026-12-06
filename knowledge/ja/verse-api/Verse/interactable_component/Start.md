# interactable_component.Start

> 要約: agent のインタラクトを開始する（StartedEvent）。v43.12 の実機では、Verse から呼ぶと InteractableDuration（長押し時間）が設定されていても待たずにその場で成功まで進み、SucceededEvent も出た。開始できなければ（Disable 中など）失敗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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
