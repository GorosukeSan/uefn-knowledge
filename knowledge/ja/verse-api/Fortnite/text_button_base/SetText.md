# text_button_base.SetText

> 要約: ボタンの文字を設定する（GetText は string）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Sets the text displayed in the widget.
SetText<native><public>(InText:message):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `button_loud に SetText → GetText` → `go`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }

settext_example := class(creative_device):
    Label<localizes>:message = "決定"

    OnBegin<override>()<suspends>:void =
        Button := button_loud{DefaultText := Label}
        Button.SetText(NewLabel)

    NewLabel<localizes>:message = "キャンセル"
```
