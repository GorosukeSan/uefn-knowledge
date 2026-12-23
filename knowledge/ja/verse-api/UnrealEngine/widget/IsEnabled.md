# widget.IsEnabled

> 要約: 操作を受け付ける状態なら true。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# `true` if this `widget` can be modified interactively by the player.
IsEnabled<native><public>():logic
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定の IsEnabled と、親を SetEnabled(false) したときの子の IsEnabled` → `default=true childWhenParentDisabled=true parent=false`
- 片側だけ確認（v44.00 実機）: `別の入れ物と深さ: overlay / stack_box の親を無効にした子、canvas > overlay > text で根を無効にした孫。対照として子自身を SetEnabled(false)` → `overlay disabled: child=true parent=false | stack_box disabled: child=true | canvas>overlay>text, canvas disabled: grandchild=true middle=true | control, child itself disabled=false`
- 片側だけ確認（v44.00 実機）: `別の状態: 画面に足した後で親を SetEnabled(false) にし、text と button の子の IsEnabled を読む。もう一度 true に戻す` → `on screen, canvas disabled: text child=true button child=true canvas=false | re-enabled: text child=true button child=true canvas=true`

## 仕様（宣言）
- digest の説明は「プレイヤーがこの widget を対話的に変更できるなら `true`」。
- 既定値は `true`（実機）。画面に足す前も `true`。
- 親を `SetEnabled(false)` にしても、子の `IsEnabled` は `true` のまま（実機）。つまり戻り値は、その widget 自身に設定した値と読める（親から継承した実効値ではない）。
- `IsEnabled` も `GetVisibility`（実機）も、子自身の値だけを返し親の影響を受けない。

## 注意点
- 親を SetEnabled(false) にしても、子の IsEnabled は true のまま。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

CanClick(Item:widget):logic =
    Item.IsEnabled()
```
