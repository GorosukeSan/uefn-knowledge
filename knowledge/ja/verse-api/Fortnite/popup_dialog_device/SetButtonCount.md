# popup_dialog_device.SetButtonCount

> 要約: ポップアップが持つボタンの数を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the number of buttons this popup has.
# Button Count is not updated on active Popups.
SetButtonCount<public>(Count:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetTitleText・SetDescriptionText・SetButtonCount(2)・SetButtonText(…, 1) → Get〜 → Show(P) → 0.5 秒 → Hide(P)` → `title0=[] desc0=[] title=[VR title] desc=[VR desc] b0=[OK] b1=[VR b1] b9=[VR b9] bNeg=[]`
<!-- CHK:BEGIN -->

## 注意点
- 表示中のポップアップには反映されない。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setbuttoncount_example := class(creative_device):
    @editable
    Device:popup_dialog_device = popup_dialog_device{}

    OnBegin<override>()<suspends>:void =
        # 表示中のポップアップには反映されない。
        Device.SetButtonCount(2)
```
