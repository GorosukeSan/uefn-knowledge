# player_counter_device.IsShowingInfoPanel

> 要約: 情報パネルを出していれば成功する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns whether this device is represented in the world as an info panel showing Current + Required player counts.
IsShowingInfoPanel<public>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `置いたままの IsShowingInfoPanel[]` → `false`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isshowinginfopanel_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsShowingInfoPanel[]):
            Print("情報パネルを表示中")
        else:
            Print("情報パネルは非表示")
```
