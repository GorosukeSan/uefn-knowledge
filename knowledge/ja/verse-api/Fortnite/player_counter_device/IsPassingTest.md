# player_counter_device.IsPassingTest

> 要約: 今の人数が目標の条件を満たしていれば成功する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Is true if the device is currently succeeding in its comparison.
IsPassingTest<public>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `目標 1 で、0 人と 1 人のときの IsPassingTest[]` → `target1 count0=false count1=true`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

ispassingtest_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsPassingTest[]):
            Print("人数が目標の条件を満たしている")
        else:
            Print("条件を満たしていない")
```
