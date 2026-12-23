# prop_o_matic_manager_device.SetShowPropsRemaining

> 要約: UI に残りのプロップ数を表示するかどうかを切り替える。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Toggle showing the props remaining on the UI.
SetShowPropsRemaining<public>(On:logic):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setshowpropsremaining_example := class(creative_device):
    @editable
    Device:prop_o_matic_manager_device = prop_o_matic_manager_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetShowPropsRemaining(true)
```
