# reads

> 要約: `<computes>`の関数でvarを読んだらV3512になった、というときの`<reads>`を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
Name()<reads>:int
Name()<reads><decides>:void
```

`<reads>`は、varのような変わる可能性がある状態を読むことを許すエフェクト指定子です。書き込みや、`var`の定義はできません。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

score_board := class:
    var Points:int = 10

    # var の読み出しには reads が要る
    GetPoints()<reads>:int =
        Points

    HasAtLeast(Goal:int)<reads><decides>:void =
        Points >= Goal

Check(Board:score_board)<transacts>:void =
    if (Board.HasAtLeast[5]):
        Print("{Board.GetPoints()}")
```

点数を持つclassです。GetPointsは点数を返すだけ、HasAtLeastは目標に届いているかを調べるだけなので、どちらも`<reads>`にしています。

`<reads>`の関数は、`Board.HasAtLeast[5]`のように`if`の条件から呼べます。指定子を何も書かない関数は「失敗しても元に戻せない」（no_rollback）という扱いなので、`if`の条件からは呼べません（[effects](effects.md)）。

## できること、できないこと
| 項目 | 内容 |
|---|---|
| できること | varの読み出し、`<computes>` / `<reads>`の関数の呼び出し（`Sqrt`、`Floor`、`Lerp`、floatの`ToString`、`GetComponent`など） |
| `set` | V3512 |
| ローカルの`var`の定義 | V3512 |
| 普通のclassの生成 | V3512（`class<reads>`や`class<computes>`のclassは作れます） |
| `<transacts>`の関数の呼び出し、`Print` | V3512 |
| キャラクターの`GetTransform`、`GetSimulationElapsedTime` | V3512（読むだけに見えますが`<transacts>`です） |
| `<transacts>`との併用 | V3565 |
| 親が`<computes>`のoverrideを`<reads>`にする | V3532 / V3523 |

## 公開APIのエフェクト

状態を読むだけのgetterや判定に使います。公開APIは後からエフェクトを増やせません。今は読んでいなくても、将来状態を読むかもしれない関数は、`<computes>`ではなく`<reads>`にしておきましょう。

付けられるのは関数、メソッド、class、struct、interface、関数の型で、`<computes><reads>`と重ねて書くこともできます（`<reads>`だけと同じ意味です）。digest v44.10では279か所にあり、`player.IsActive`のような、状態を読むだけの関数に付いています。

## 関連
- [effects](effects.md) / [computes](computes.md) / [writes](writes.md) / [transacts](transacts.md)
- [公開後の互換性](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
