# billboard_device.SetTextSize

> 要約: デバイスの *Text* の *Text Size* を設定する。範囲 [8, 24] に丸められる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Text Size* of the device *Text*. Clamped to range [8, 24].
SetTextSize<public>(Size:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、代表値と両端の値を読み返し（48 → 24、-3 → 8））: `GetTextSize・GetShowBorder の既定 → SetTextSize(48)・SetShowBorder(反転) → 読み返し → SetText・ShowText・HideText・UpdateDisplay → 戻す` → `size0=12 set48=24 setNeg=8 border0=0 toggled=1`
<!-- CHK:BEGIN -->

## 注意点
- 値は8〜24に丸められる

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# デバイスの *Text* の *Text Size* を設定する。範囲 [8, 24] に丸められる。
settextsize_example := class(creative_device):
    @editable
    Target:billboard_device = billboard_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetTextSize(16)
```
