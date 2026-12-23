# pulse_trigger_device.GetDamage

> 要約: 有効なパルスが当たった対象に与えるダメージを返す。値は `0 <= GetDamage <= 100000` の範囲に制限される。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the damage to be applied to those hit by an active pulse. Clamped between `0 <= GetDamage <= 100000`.
GetDamage<public>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetDamage(0) 後の GetDamage` → `0.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getdamage_example := class(creative_device):
    @editable
    Device:pulse_trigger_device = pulse_trigger_device{}

    OnBegin<override>()<suspends>:void =
        Print("パルスのダメージ {Device.GetDamage()}")
```
