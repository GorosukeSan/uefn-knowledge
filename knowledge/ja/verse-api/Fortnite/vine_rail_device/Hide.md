# vine_rail_device.Hide

> 要約: トラックを非表示にする。有効であれば、プレイヤーはトラック上でグラインドできる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Hides the track. Players can still grind on the track if it is enabled.
Hide<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hide_example := class(creative_device):
    @editable
    Device:vine_rail_device = vine_rail_device{}

    OnBegin<override>()<suspends>:void =
        Device.Hide()
```
