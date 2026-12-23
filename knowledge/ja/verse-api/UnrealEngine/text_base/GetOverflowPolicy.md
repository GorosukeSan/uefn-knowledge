# text_base.GetOverflowPolicy

> 要約: 文字があふれたときの扱い（Clip / Ellipsis）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Gets the policy that determine what happens when the text is longer than its allowed length.
GetOverflowPolicy<native><public>():text_overflow_policy
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / DefaultOverflowPolicy := Ellipsis の GetOverflowPolicy` → `default=Clip defaultEllipsis=Ellipsis`

## 仕様（宣言）
- 実機: 既定は `Clip`。`DefaultOverflowPolicy := Ellipsis` で作ると `Ellipsis`。
- 実機: `SetOverflowPolicy` の値がそのまま読める。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Clips(Text:text_base):logic =
    Policy := Text.GetOverflowPolicy()
    if (Policy = text_overflow_policy.Clip):
        true
    else:
        false
```
