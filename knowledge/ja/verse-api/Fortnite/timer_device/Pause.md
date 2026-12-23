# timer_device.Pause

> 要約: タイマーを止める。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Pauses the timer for `Agent`.
Pause<public>(Agent:agent):void = external {}

# Pauses the timer.
Pause<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Start → 0.5 秒 → Pause → さらに 0.5 秒` → `atPause=9.499087 0.5sLater=9.499087`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

pause_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.Start()
        Sleep(2.0)
        Device.Pause()
        Print("止めた時点の残り {Device.GetActiveDuration()}")
```
