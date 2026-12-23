# service_station_device.SetHealth

> 要約: オブジェクトの体力を `Health` に設定する。値は 1.0 から `GetMaxHealth` の範囲に制限される。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the health state of the object to `Health`.
# * Health state will be clamped between 1.0 and `GetMaxHealth`.
# * Health state cannot be directly set to 0.0. To eliminate `healthful` objects use the `damageable.Damage` functions instead.
SetHealth<override>(Health:float)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- 体力を直接 0.0 にはできない。倒すには `damageable.Damage` を使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

sethealth_example := class(creative_device):
    @editable
    Device:service_station_device = service_station_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetHealth(100.0)
```
