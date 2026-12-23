# sight_detector_component.OnSimulate

> 要約: シミュレーション中に動く処理（視界の中の emitter を毎回調べる）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
OnSimulate<override>()<suspends>:void = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `見えている状態で Range を 100 に縮めて 0.5 秒` → `range2000_at500=[] afterRange100=[]`

## 仕様
- 実機: 見えている状態で `Range` を 100 に縮めて 0.5 秒待っても、受け取ったイベントは前後とも `[]`。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onsimulate_example := class(sight_detector_component):
    OnSimulate<override>()<suspends>:void =
        (super:)OnSimulate()
        Print("sight detector simulating")
```
