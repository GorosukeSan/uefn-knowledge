# transacts

> 要約: 変数を書き換える関数を`if`の条件から呼びたいときに必要になる`<transacts>`を紹介します。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

counter := class:
    var Total:int = 0

    # 状態を書き換え、失敗したらロールバックできる
    Add(Amount:int)<transacts>:void =
        set Total += Amount

    # 判定に失敗すると引き算ごと取り消される
    TrySpend(Cost:int)<transacts><decides>:void =
        set Total -= Cost
        Total >= 0
```

`<transacts>`は、状態の読み書きや、`var`・classの生成をまとめて許可するエフェクト指定子です。失敗したときにロールバックできる（no_rollbackでない）ことも表します。

TrySpendは、先に`Total`から引いてから、0以上かを調べています。判定に失敗すると引き算ごと取り消されるので、残高がマイナスのまま残ることはありません。

## 書き方
```verse
Name()<transacts>:int
c := class<transacts>:
```

関数やメソッド、class・interface、関数の型に付けられます。classとinterfaceは、指定が無くても`<transacts>`扱いです。

## 付けないとどうなるのか

指定子を何も書かない関数は、「`<transacts>` + no_rollback」という状態です。`<transacts>`と書いてあげると、no_rollbackが外れます。

`if`の条件やclassの`block:`から呼ぶ関数には、`<transacts>`（か`<reads>` / `<computes>`）が必要です。状態を変える補助関数に付け忘れると、呼ぶ側でV3512になります。ちなみに、指定子の無い関数から`<transacts>`の関数を呼ぶのは大丈夫です。

状態を書き換える関数には`<transacts>`、読むだけなら`<reads>`、状態に触らないなら`<computes>`を使います。公開APIは後からエフェクトを増やせないので、最初に選んでおきましょう。

## できること・できないこと

| 項目 | 内容 |
|---|---|
| できること | `var`の定義と読み出し、`set`、classの生成、`Print`、`<transacts>` / `<reads>` / `<computes>`の関数の呼び出し |
| できないこと | 指定子の無い関数（no_rollback）の呼び出し、`spawn{}`、`<suspends>`の関数の直接呼び出し |
| `<computes>` `<reads>` `<writes>` `<allocates>` `<converges>`との併用 | V3565 |
| `<transacts><transacts>` | V3565 |
| override | 親が`<transacts>`ならエフェクトを減らせる。親が`<computes>`の子に付けるとV3532 / V3523 |

`<reads><transacts>`のように重ねて書くこともできません。

## 関連
- [effects](effects.md) / [reads](reads.md) / [writes](writes.md) / [allocates](allocates.md) / [computes](computes.md) / [decides](decides.md) / [failure](failure.md)
- [公開後の互換性](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
