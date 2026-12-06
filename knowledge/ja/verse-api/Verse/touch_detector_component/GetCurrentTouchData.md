# touch_detector_component.GetCurrentTouchData（@experimental）

> 要約: 触れている最中の emitter の touch_data を返す。触れていなければ失敗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception/touch_detector_component`

## 宣言
```verse
# /Verse.org/Perception/touch_detector_component
# Return the latest touch_data cached for Emitter. Succeeds while this detector has an open contact with it, fails otherwise.
# Refreshed on every continuing-collide signal.
GetCurrentTouchData<public>(Emitter:touch_emitter_component)<transacts><decides>:touch_data = external {}
```

## 引数・戻り値
- `Emitter`: 調べる相手の `touch_emitter_component`。
- 戻り値: [touch_data](../touch_data/README.md)（`Hit:collision_hit`）。

## 失敗・効果
- `<decides>`: 接触中でなければ失敗。`<transacts>`。

## 実機での挙動
（v43.12）
- emitter を付けたキャラクターを detector の床に立たせても、壁の前に置いても失敗（衝突イベント自体が来ていない）。
- 片側だけ確認（v43.12 実機）: `検出箱へ箱を動かし入れる前と、動かし終えた後（重なったまま）` → `before=fail during=fail events=[]`

## 注意点
- `touch_detection_event.TouchData` は状態が変わった瞬間の値で固定される。接触中に変わり続ける値（接触点など）が欲しいときにこれを呼ぶ（digest の `touch_detection_event` のコメント）。
