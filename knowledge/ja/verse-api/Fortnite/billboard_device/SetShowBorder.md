# billboard_device.SetShowBorder

> 要約: デバイスの枠メッシュの表示を設定する。デバイスの衝突を有効にするかどうかも決まる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the visibility of the device border mesh. This also determines whether the device collision is enabled.
SetShowBorder<public>(Show:logic):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetTextSize・GetShowBorder の既定 → SetTextSize(48)・SetShowBorder(反転) → 読み返し → SetText・ShowText・HideText・UpdateDisplay → 戻す` → `size0=12 set48=24 setNeg=8 border0=0 toggled=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# デバイスの枠メッシュの表示を設定する。デバイスの衝突を有効にするかどうかも決まる。
setshowborder_example := class(creative_device):
    @editable
    Target:billboard_device = billboard_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetShowBorder(true)
```
