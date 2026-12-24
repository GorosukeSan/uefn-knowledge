# Verse.Join

> 要約: 配列の要素を、間に区切りを入れて1つにつなぎます。`string`用と`message`用があります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
一覧を1行で表示したいときに使います。区切りは間にだけ入るので、最後の余分なカンマを消す処理は要りません。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# スコアの一覧を「120 / 95 / 80」の形にする
FormatScores(Scores:[]int)<transacts>:string =
    Texts := for (Score : Scores):
        ToString(Score)
    Join(Texts, " / ")
```

## 動きと注意点
- 配列が空なら空の文字列、1つだけなら区切り無しでその要素になります。
- プレイヤーに見せる文は、`message`の配列でつなぐと翻訳できる形のまま扱えます。`message`用は、v41.00以降にアップロードしたプロジェクトで使えます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Makes a `message` by concatenating `Separator` between the elements of `Messages`.
Join<native><public>(Messages:[]message, Separator:message)<transacts>:message

# Makes a `string` by concatenating `Separator` between the elements of `Strings`.
Join<native><public>(Strings:[]string, Separator:string)<computes><predicts>:string
```

## 関連
- [ToString](ToString.md)
