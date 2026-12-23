# service_station_device.Damage

> 要約: `damageable` オブジェクトに `Amount` ぶんのダメージを発信元なしで与える。`Amount` が 0 未満ならダメージは発生せず、発信元とダメージ元が分かる場合は `damage_args` を取るオーバーロードを使う。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Damage the `damageable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no damage.
# Use `Damage(:damage_args):void` when damage is being applied from a known instigator and source.
Damage<override>(Amount:float):void = external {}

# Damage the `damageable` object by `Args.Amount`. Setting `Amount` to less than 0 will cause no damage.
Damage<override>(Args:damage_args):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

damage_example := class(creative_device):
    @editable
    Device:service_station_device = service_station_device{}

    OnBegin<override>()<suspends>:void =
        Device.Damage(50.0)
```
