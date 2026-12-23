# text_base.SetJustification

> 要約: 文字の揃え方を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the text justification in the widget.
SetJustification<native><public>(InJustification:text_justification):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `画面に足さずに Center、画面上で InvariantRight を設定して読む` → `offScreen(Center)=Center onScreen(InvariantRight)=Right`
- 片側だけ確認（v44.00 実機）: 画面: 幅 600 のスロットで Right にしても左に出たまま（折り返し・幅の条件は未確認）

## 仕様（宣言）
- 実機: `Center` を設定して `Center` が読めた。`InvariantRight` を設定すると、読み戻しは `Right`。Invariant 系は `Left` / `Right` として読める。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Center(Text:text_base):void =
    Text.SetJustification(text_justification.Center)
```
