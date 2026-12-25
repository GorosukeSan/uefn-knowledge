# then / else

> 要約: `if`の条件が成功したときと失敗したときの処理を書く`then`と`else`の書き方と、エラーになる形を紹介します。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

Grade(Score:int)<computes>:string =
    if:
        Score >= 0
        Score <= 100
    then:
        if (Score >= 60):
            "pass"
        else:
            "fail"
    else:
        "invalid"
```

点数を判定する関数です。`if:`の下に条件を2行並べると、両方成功したときだけ`then:`に進みます。どちらかが失敗した場合は、`else:`の"invalid"です。

このように`then:`は、条件を複数行で書く`if:`の形などで使います。成功したときと失敗したときの動きは[if](if.md)にもまとめています。

## 書き方
```verse
if (C) then A else B

if:
    Condition1
    Condition2
then:
    A
else:
    B
```

1行で書く`if (C) then A else B`の形もあります。`if (A > 0) then {1} else {0}`のように波かっこで書いても通ります。

段階で分けたい場合は`else if`を、値の一覧で分けたい場合は[case](case.md)を使いましょう。`elif`や`elsif`は使えません。

## elseが必要なとき

値を返す`if`には`else`が必要です。無いとV3510になります。voidの関数であれば省けます。

`if:`で`then:`を省いて`else:`だけを書いた場合、値はvoid扱いです。また、`then`と`else`の型が無関係だと、`comparable`などの共通の型になります。

## 中で使えるもの

条件で定義した名前は、`then`の中でだけ使えます。`else`の中で使おうとするとV3506になります。

`then`と`else`の中は失敗コンテキストではないので、そこで`set`した内容は戻りません。

## エラーになる書き方

| 書いたもの | 結果 |
|---|---|
| `if`の無い`then:` / `else:` | V3100 |
| `elif` / `elsif` | V3100（`else if`と書く） |
| `else`を2つ | V3100 |
| 定義の名前に`then` / `else` | V3100 |

## 関連
- [if](if.md) / [case](case.md) / [do](do.md) / [failure](failure.md)
