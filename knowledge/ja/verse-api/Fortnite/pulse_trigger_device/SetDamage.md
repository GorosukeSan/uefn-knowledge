# pulse_trigger_device.SetDamage

> 要約: 有効なパルスが当たった対象に与えるダメージを設定する。値は `0 <= GetDamage <= 100000` の範囲に制限され、パルスの見た目はダメージを与えるかどうかに合わせて変わる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the damage to be applied to those hit by an active pulse. Clamped between `0 <= GetDamage <= 100000`.
# Pulse visuals will change to reflect whether the pulse causes damage or not.
SetDamage<public>(Damage:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetDamage(5.0) → GetDamage → SetDamage(0.0)` → `before=0.000000 set5=5.000000 set0=0.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setdamage_example := class(creative_device):
    @editable
    Device:pulse_trigger_device = pulse_trigger_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetDamage(10.0)
```
