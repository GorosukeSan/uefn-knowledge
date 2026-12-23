# stat_powerup_device.GetMagnitude

> 要約: パワーアップの現在の *Magnitude* を返す。Stat Powerup では、拾ったプレイヤーに加減算されるステート値にあたる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the current *Magnitude* for the powerup.
# For the Stat Powerup, this is the value of the stat that the powerup will add or remove to a player that picks up the powerup.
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

getmagnitude_example := class(creative_device):
    @editable
    Device:stat_powerup_device = stat_powerup_device{}

    OnBegin<override>()<suspends>:void =
        Print("加減算される値 {Device.GetMagnitude()}")
```
