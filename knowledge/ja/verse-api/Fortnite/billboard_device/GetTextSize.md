# billboard_device.GetTextSize

> 要約: デバイスの *Text* の *Text Size* を `int` で返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the *Text Size* of the device *Text*.
GetTextSize<public>()<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、代表値と両端の値を読み返し（48 → 24、-3 → 8））: `GetTextSize・GetShowBorder の既定 → SetTextSize(48)・SetShowBorder(反転) → 読み返し → SetText・ShowText・HideText・UpdateDisplay → 戻す` → `size0=12 set48=24 setNeg=8 border0=0 toggled=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# デバイスの *Text* の *Text Size* を `int` で返す。
gettextsize_example := class(creative_device):
    @editable
    Target:billboard_device = billboard_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetTextSize()
        Print("GetTextSize の値: {Value}")
```
