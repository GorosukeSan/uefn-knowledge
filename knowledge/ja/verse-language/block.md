# block

> 要約: 式をまとめて1つの値にしたいときの`block`の使い方です。中で定義した名前が使えない、`,`で書いたらタプルになった、という所も紹介します。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

block_demo_device := class(creative_device):
    Area(Width:int, Height:int):int =
        Inner := block:
            # A と B は block の外から見えない
            A := Width - 2
            B := Height - 2
            A * B
        Inner + 1

    OnBegin<override>()<suspends>:void =
        Print("area={Area(5, 6)}")
```

Areaは、縦横から2を引いた内側の面積を計算して、1を足して返す関数です。途中で使うAとBは`block`の中で`:=`で定義しているので、外からは見えません。外で使おうとするとV3506になります。

`block`全体の値は最後の式の値なので、ここでは`A * B`がInnerに入ります。一時的な変数を外に散らかしたくないときに便利です。

## 書き方
```verse
block:
    A := 2
    A * 10
block { A := 1; A + 1 }
{ 1; 2 }          # block を省いた波かっこ
(1; 2)            # 丸かっこと ;
```

`if` / `for` / `loop` / `case`の本体も、`block`と同じようにインデントか`{ }`で書きます。`block: 1`のように`:`の後ろへ1行で続けるとV3514です。

## `;`と`,`の違い
`;`と改行は次の式への区切りですが、`,`は値をタプルに並べる記号です。2つの文のつもりで`block { 1, 2 }`と書くと、タプル`(1, 2)`になってしまうので、`:int`で返すとV3510になります。

空の`block {}`は、voidの関数なら使えます。こちらも`:int`で返すとV3510です。

## 名前と変数
外側にある名前を中で定義し直すことはできず、V3532になります。外側の定義が`block`より後ろにあっても同じです。並んだ別々の`block`どうしなら、同じ名前を使えます。

外側の`var`は中から`set`できて、変更はそのまま残ります。`set (block { A }) = 9`と書いてもAは変わらないので、変数に直接`set`しましょう。

`block`は失敗コンテキストを作りません。そのため、ふつうの関数の`block`に`Values[0]`をそのまま書くとV3512です。`if`の条件の中に書いた`block`は条件の一部なので、条件が失敗すると、中で行った`set`も戻ります。

## 抜けるとき
`block`を抜けるときに、中の[defer](defer.md)が実行されます。`return`は関数ごと抜けるので、後ろに式があると、そこは実行されないという警告（V2000）が出ます。

## 関連
[if](if.md) ／ [for](for.md) ／ [loop](loop.md) ／ [case](case.md) ／ [defer](defer.md) ／ [return](return.md)
