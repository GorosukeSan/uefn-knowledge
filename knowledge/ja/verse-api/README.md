# Verse API リファレンス

> 要約: UEFN の Verse API（`/Fortnite.com`・`/UnrealEngine.com`・`/Verse.org`）の型と関数を 1 つずつ引くためのページ集。宣言（digest）と宣言から分かる性質に、実機で確かめた挙動と注意点を足している。
> 対象: UEFN v44.00

## 探し方
- 関数名・型名で検索する（例: `GetComponent`、`weak_map`、`TeleportTo`）。検索画面ではカテゴリ「verse-api」で絞れる。
- パッケージから順にたどる: [Fortnite](Fortnite/README.md)（`/Fortnite.com`）・[UnrealEngine](UnrealEngine/README.md)（`/UnrealEngine.com`）・[Verse](Verse/README.md)（`/Verse.org`）。
- 「どう組むか」「なぜ動かないか」は、ノウハウのページ（[uefn](../uefn/01_VerseLanguage/_Index.md)）を先に読む。このリファレンスは 1 つの API の事実を確かめる所。

## ページの読み方
- **宣言**: v44.00 の digest（Epic が公開している API の宣言）からそのまま取ったもの。コメントは Epic の説明（英語）。
- **性質（宣言から）**: 宣言の指定子（`<decides>`・`<transacts>`・`<suspends>` など）から機械的に分かること。どの文脈から呼べるか、失敗するか。
- **実機での挙動・注意点**: UEFN で動かしたときの結果。行の頭の `v44.00` などは、動かした版。`→` の左が操作、右が読み取った値。
- 「実機での挙動」の節が無いページは、宣言と Epic の説明をもとにしたもの。
- 実機の結果は確かめた版のもの。新しい版で変わっていることがある。
