# timer_device.GetActiveDuration

> 要約: 残り時間（秒）を返す（agent を渡すとその agent の残り時間）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the remaining time (in seconds) on the timer for `Agent`.
GetActiveDuration<public>(Agent:agent)<transacts>:float = external {}

# Returns the remaining time (in seconds) on the timer if it is set to be global.
GetActiveDuration<public>()<transacts>:float = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `10 秒で Start → 0.5 秒後の GetActiveDuration() と GetActiveDuration(P)` → `global=9.499094 agent=9.499094`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getactiveduration_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.Start()
        Sleep(1.0)
        Print("残り {Device.GetActiveDuration()} 秒")
```
