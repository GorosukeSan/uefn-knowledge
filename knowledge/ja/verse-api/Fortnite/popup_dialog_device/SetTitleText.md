# popup_dialog_device.SetTitleText

> 要約: ポップアップの*Title*テキストを設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Title* text for this popup. `Text` should be no more than `32` characters.
SetTitleText<public>(Text:message):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetTitleText・SetDescriptionText・SetButtonCount(2)・SetButtonText(…, 1) → Get〜 → Show(P) → 0.5 秒 → Hide(P)` → `title0=[] desc0=[] title=[VR title] desc=[VR desc] b0=[OK] b1=[VR b1] b9=[VR b9] bNeg=[]`
<!-- CHK:BEGIN -->

## 注意点
- `Text`は32文字以内にする。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

settitletext_example := class(creative_device):
    @editable
    Device:popup_dialog_device = popup_dialog_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetTitleText(Title)

    Title<localizes>:message = "確認"
```
