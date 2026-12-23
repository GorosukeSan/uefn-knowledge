# damage_amplifier_powerup_device.GetMagnitude

> 要約: パワーアップの現在の *Magnitude* を返す。Damage Amplifier Powerup ではダメージ倍率にあたる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the current *Magnitude* for the powerup.
# For the Damage Amplifier Powerup, this is the damage multiplier.
GetMagnitude<public>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `GetMagnitude → SetMagnitude(2.5)・(-1) → 読み返し → 戻す。GetDuration → SetDuration(7)・(-3) → 読み返し` → `magnitude 2.000000 -> 2.500000 -> neg 0.000000 | duration 3.000000 -> 7.000000 -> neg 0.000000`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# パワーアップの現在の *Magnitude* を返す。
getmagnitude_example := class(creative_device):
    @editable
    Target:damage_amplifier_powerup_device = damage_amplifier_powerup_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetMagnitude()
        Print("GetMagnitude の値: {Value}")
```
