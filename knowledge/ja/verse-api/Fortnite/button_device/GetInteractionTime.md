# button_device.GetInteractionTime

> 要約: このデバイスを作動させるのに必要な操作時間（秒）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the duration of the interaction required to activate this device (in seconds).
GetInteractionTime<public>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、既定・代表値・負の値を読み返し）: `既定 / SetInteractionTime(2.5) / (-1.0) の後の GetInteractionTime` → `default=0.000000 set2.5=2.500000 setNeg=0.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このデバイスを作動させるのに必要な操作時間（秒）を返す。
getinteractiontime_example := class(creative_device):
    @editable
    Target:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetInteractionTime()
        Print("GetInteractionTime の値: {Value}")
```
