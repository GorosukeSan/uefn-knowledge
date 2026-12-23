# text_base.GetTextSize

> 要約: 文字の大きさを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Gets the size of the displayed text.
GetTextSize<native><public>():float
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / DefaultTextSize := 30 の GetTextSize` → `default=32.000000 default30=30.000000`

## 仕様（宣言）
- 実機: 既定は 32.0。`DefaultTextSize := 30` で作ると 30.0。
- 実機: `SetTextSize` の値がそのまま読める（負・0 も）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

CurrentSize(Text:text_base):float =
    Text.GetTextSize()
```
