# billboard_device.GetShowBorder

> 要約: デバイスの枠が有効なら `true` を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns `true` if the device border is enabled.
GetShowBorder<public>()<transacts>:logic = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetTextSize・GetShowBorder の既定 → SetTextSize(48)・SetShowBorder(反転) → 読み返し → SetText・ShowText・HideText・UpdateDisplay → 戻す` → `size0=12 set48=24 setNeg=8 border0=0 toggled=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# デバイスの枠が有効なら `true` を返す。
getshowborder_example := class(creative_device):
    @editable
    Target:billboard_device = billboard_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.GetShowBorder() = true):
            Print("GetShowBorder は true")
        else:
            Print("GetShowBorder は false")
```
