# hearing_emitter_component.Emit

> 要約: 重なっている hearing detector へ、渡した hearing_data で 1 回きりの検出イベント（Instant）を送る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
# Fires a one-shot hearing_detection_event with DetectionState = Instant to overlapping detectors, carrying the given SenseData.
# Fires regardless of PassiveEmissionEnabled.
Emit<public>(SenseData:hearing_data):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `検出箱の中の emitter で Emit(Loudness=80) → 受け取ったイベント（passive の分も含む）` → `events=[H:Instant(80.000000)]`

## 仕様
- 実機: 検出箱の中の emitter で `Emit(Loudness=80)` すると、受け取ったイベントは `[H:Instant(80.000000)]` の 1 件だった。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Shout(Emitter:hearing_emitter_component):void =
    # 一度だけ鳴らす。重なっている detector に Instant で届く
    Emitter.Emit(hearing_data{Loudness := 0.8})
```
