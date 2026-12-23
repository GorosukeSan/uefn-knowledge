# nitro_hoop_device.GetCooldownDelay

> 要約: クールダウンの遅延時間を秒で返す。クールダウンの発動からクールダウンフェーズに入るまでの遅延。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Return the duration of the cooldown delay in seconds. This is the delay between triggering a cooldown and entering the cooldown phase.
GetCooldownDelay<public>():float = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getcooldowndelay_example := class(creative_device):
    @editable
    Device:nitro_hoop_device = nitro_hoop_device{}

    OnBegin<override>()<suspends>:void =
        Print("クールダウンまでの遅延 {Device.GetCooldownDelay()} 秒")
```
