# nitro_hoop_device.SetDefaultCooldownDuration

> 要約: クールダウン状態の既定の長さを`Seconds`秒に設定する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the default duration of the cooldown state to `Seconds`.
# * `Seconds` is clamped between `1.0` and `60.0`.
SetDefaultCooldownDuration<public>(Seconds:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- 値は`1.0`から`60.0`の範囲に収められる。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setdefaultcooldownduration_example := class(creative_device):
    @editable
    Device:nitro_hoop_device = nitro_hoop_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetDefaultCooldownDuration(10.0)
```
