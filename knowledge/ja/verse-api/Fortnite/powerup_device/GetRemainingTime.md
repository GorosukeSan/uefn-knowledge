# powerup_device.GetRemainingTime

> 要約: `Agent`に効果が適用されていれば、その残り時間を返す。効果が無期限なら-1.0、`Agent`に効果がなければ0.0を返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# If the `Agent` has the effect applied to them, this will return the remaining time the effect has.
# Returns -1.0 if the effect has an infinite duration.
# Returns 0.0 if the `Agent` does not have the effect applied.
GetRemainingTime<public>(Agent:agent)<transacts>:float = external {}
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

getremainingtime_example := class(creative_device):
    @editable
    Device:health_powerup_device = health_powerup_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Print("残り {Device.GetRemainingTime(Agent)} 秒（-1.0 は無期限）")
```
