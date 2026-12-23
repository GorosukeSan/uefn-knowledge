# timer_device.Reset

> 要約: タイマーを止めて最初の時間に戻す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets the timer back to its base time and stops it for `Agent`.
(/Fortnite.com/Devices/timer_device:)Reset<public>(Agent:agent):void = external {}

# Resets the timer back to its base time and stops it.
(/Fortnite.com/Devices/timer_device:)Reset<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Start → 0.5 秒 → Reset → 0.3 秒後` → `running=9.499091 afterReset=60.000000 0.3sLater=60.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

reset_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.Start()
        Sleep(1.0)
        Device.Reset()
        Print("リセット後 {Device.GetActiveDuration()}")
```
