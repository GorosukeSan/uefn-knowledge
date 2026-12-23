# text_base.SetText

> 要約: 表示する文字を設定する（GetText は string で返る）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the text displayed in the widget.
SetText<native><public>(InText:message):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `画面に足していない text_block で GetText → SetText → GetText` → `notAdded: before=a after=b`
- 確認済み（v44.00 実機、Get の読み返しと、画面の前後）: 画面: LEFT → RIGHT に変わった

## 仕様（宣言）
- 実機: 画面に足していない `text_block` でも、`SetText` 後に `GetText` で読み戻せた（a → b）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

ScoreText<localizes>(Score:int):message = "スコア: {Score}"

ShowScore(Text:text_base, Score:int):void =
    # 文字列ではなく message を渡す
    Text.SetText(ScoreText(Score))
```
