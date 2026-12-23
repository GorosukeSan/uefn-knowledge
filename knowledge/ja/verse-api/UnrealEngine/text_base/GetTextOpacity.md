# text_base.GetTextOpacity

> 要約: 文字の不透明度（0〜1）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Gets the opacity of the displayed text.
GetTextOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / DefaultTextOpacity := 0.4 の GetTextOpacity` → `default=1.000000 default0.4=0.400000`

## 仕様（宣言）
- 実機: 既定は 1.0。`DefaultTextOpacity := 0.4` で作ると 0.4。
- 実機: `SetTextOpacity` の値がそのまま読める。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

CurrentOpacity(Text:text_base):float =
    Text.GetTextOpacity()
```
