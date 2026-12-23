# text_base.SetOverflowPolicy

> 要約: 文字があふれたときの扱いを設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the policy that determine what happens when the text is longer than its allowed length.
SetOverflowPolicy<native><public>(InOverflowPolicy:text_overflow_policy):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `画面に足さずに Ellipsis、画面上で Clip を設定して読む` → `offScreen(Ellipsis)=Ellipsis onScreen(Clip)=Clip`
- 片側だけ確認（v44.00 実機）: 画面: 幅 200 のスロットで Ellipsis にしても省略されず、はみ出して出た（条件は未確認）

## 仕様（宣言）
- 実機: 画面に足していなくても `Ellipsis` を設定して読み戻せた。画面上で `Clip` に戻しても読み戻せた。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Ellipsize(Text:text_base):void =
    Text.SetOverflowPolicy(text_overflow_policy.Ellipsis)
```
