# health_powerup_device.GetMagnitude

> 要約: パワーアップの現在の*Magnitude*を返す。ヘルスパワーアップでは、加算または減算される体力・シールドの量。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the current *Magnitude* for the powerup.
# For the Health Powerup, this is the amount of health or shield that the powerup will add or remove,
GetMagnitude<public>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# パワーアップの現在の*Magnitude*を返す。ヘルスパワーアップでは、加算または減算される体力・シールドの量。
getmagnitude_example := class(creative_device):
    @editable
    Target:health_powerup_device = health_powerup_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetMagnitude()
        Print("GetMagnitude の値: {Value}")
```
