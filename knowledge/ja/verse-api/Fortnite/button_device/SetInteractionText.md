# button_device.SetInteractionText

> 要約: プレイヤーがボタンに近づいて見たときに表示されるテキストを設定する。`Text` は64文字まで。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the text that displays when an `agent` is close to this button and looks at it. `Text` is limited to `64` characters.
SetInteractionText<public>(Text:message):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetInteractionText("Probe") → 空の message` → `no error`
<!-- CHK:BEGIN -->

## 注意点
- テキストは64文字まで

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

ExampleText<localizes>:message = "調べる"

# プレイヤーがボタンに近づいて見たときに表示されるテキストを設定する。`Text` は64文字まで。
setinteractiontext_example := class(creative_device):
    @editable
    Target:button_device = button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetInteractionText(ExampleText)
```
