# rng_device.Cancel

> 要約: 進行中の数値生成をキャンセルする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Cancels the active number generation.
Cancel<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Win / Lose / RolledMax / RolledMin を Subscribe → Activate(P) を 10 回（各 0.6 秒）→ 回数 → Disable 中に 3 回 → Enable → Cancel` → `10x win=1 lose=1 max=0 min=1 | disabled3x win=0 lose=0 | activate+cancel win=0 lose=0`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Activate × 3（3 秒おき）→ Activate の直後に Cancel → Disable → Activate → Enable → Activate。イベントの累計` → `| roll1: win=0 lose=1 max=0 min=0 | roll2: win=0 lose=1 max=0 min=0 | roll3: win=0 lose=2 max=0 min=1 | rollCancel: win=0 lose=2 max=0 min=1 | off: win=0 lose=2 max=0 min=1 | on: win=0 lose=3 max=0 min=2 `
- 片側だけ確認（v44.00 実機）: Activate の直後に Cancel すると、3 秒待っても結果のイベントは出なかった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

cancel_example := class(creative_device):
    @editable
    Device:rng_device = rng_device{}

    OnBegin<override>()<suspends>:void =
        # 進行中の数値生成を取り消す。
        Device.Activate()
        Device.Cancel()
```
