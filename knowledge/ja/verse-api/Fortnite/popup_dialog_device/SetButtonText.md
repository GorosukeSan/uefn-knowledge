# popup_dialog_device.SetButtonText

> 要約: ポップアップの指定した`Index`のボタンの*Button Text*を設定する。`Text`が空なら*OK*と表示される。ボタン1は`Index`が0。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Button Text* for a button at a specific index on this popup.
# * `Text` should be no more than `24` characters.
# * If `Text` is empty the button will show *OK* instead.
# * Button 1 uses `Index` 0.
SetButtonText<public>(Text:message, Index:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetTitleText・SetDescriptionText・SetButtonCount(2)・SetButtonText(…, 1) → Get〜 → Show(P) → 0.5 秒 → Hide(P)` → `title0=[] desc0=[] title=[VR title] desc=[VR desc] b0=[OK] b1=[VR b1] b9=[VR b9] bNeg=[]`
<!-- CHK:BEGIN -->

## 注意点
- `Text`は24文字以内にする。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setbuttontext_example := class(creative_device):
    @editable
    Device:popup_dialog_device = popup_dialog_device{}

    OnBegin<override>()<suspends>:void =
        # ボタン 1（Index 0）の文字を変える。
        Device.SetButtonText(ButtonLabel, 0)

    ButtonLabel<localizes>:message = "はい"
```
