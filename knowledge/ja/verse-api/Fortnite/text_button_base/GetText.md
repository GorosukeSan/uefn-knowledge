# text_button_base.GetText

> 要約: ウィジェットに現在入っているテキストを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Gets the text currently in the widget.
GetText<native><public>():string
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `button_loud / regular / quiet を text_button_base として受け、GetText → SetText → GetText → SetText(空)` → `loud one>two>[] default=one | regular one>two>[] default=one | quiet one>two>[] default=one`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/Diagnostics }

gettext_example := class(creative_device):
    Label<localizes>:message = "決定"

    OnBegin<override>()<suspends>:void =
        Button := button_loud{DefaultText := Label}
        Print("ボタンの文字: {Button.GetText()}")
```
