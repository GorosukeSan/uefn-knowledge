# grind_rail_device.SetRailColor

> 要約: グラインドレールの色を`color`で設定する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the color of the Grind Rail.
SetRailColor<public>(Color:color):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# グラインドレールの色を変える。
setrailcolor_example := class(creative_device):
    @editable
    Rail:grind_rail_device = grind_rail_device{}

    OnBegin<override>()<suspends>:void =
        Rail.SetRailColor(NamedColors.Orange)
```
