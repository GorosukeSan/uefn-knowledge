# popup_dialog_device.SetDescriptionText

> 要約: ポップアップの*Description*テキストを設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Description* text for this popup. `Text` should be no more than `350` characters.
SetDescriptionText<public>(Text:message):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetTitleText・SetDescriptionText・SetButtonCount(2)・SetButtonText(…, 1) → Get〜 → Show(P) → 0.5 秒 → Hide(P)` → `title0=[] desc0=[] title=[VR title] desc=[VR desc] b0=[OK] b1=[VR b1] b9=[VR b9] bNeg=[]`
<!-- CHK:BEGIN -->

## 注意点
- `Text`は350文字以内にする。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setdescriptiontext_example := class(creative_device):
    @editable
    Device:popup_dialog_device = popup_dialog_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetDescriptionText(Description)

    Description<localizes>:message = "準備はいいですか？"
```
