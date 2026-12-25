# or

> 要約: 見つからなかったら0にしたい、のように代わりの値を用意したいときに使う`or`を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
Scores[Name] or 0
A[0] or B[0] or 0
```

`or`は、左の失敗する可能性がある式が失敗したら、右を評価します。右が失敗しない値なら全体も失敗せず、右が「代わりの値」になります。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

ScoreOf(Scores:[string]int, Name:string)<computes>:int =
    Scores[Name] or 0

# 左から順に試す
FirstOfEither(A:[]int, B:[]int)<computes>:int =
    A[0] or B[0] or 0
```

ScoreOfは、名前がmapに無ければ0を返します。FirstOfEitherはAの先頭、無ければBの先頭、どちらも無ければ0です。

左から順に試して、成功した時点で止まります。左が成功すれば、右は評価されません。

## 書き換えがある場合

左の失敗した側で行った`set`は戻り、右の成功した側の変更は残ります。

失敗の理由によって処理を分けたいときは、`or`ではなく`if ... else if`を使いましょう。optionには`A? or 0`でデフォルト値を付けられます。

## よく出るエラー
| 書いたもの | 結果 |
|---|---|
| `1 or 2`、`A or B`（logic） | V3513（左は失敗する可能性がある式が必要） |
| `A[0] or -1` | 失敗コンテキストの外でも書けます |
| `A[0] or B[0]`（右も失敗する可能性がある） | 全体も失敗する可能性があります（`<decides>`の関数などが必要） |
| 左右の型が無関係 | 共通の型（`comparable`など）。`:int`に返すとV3510 |
| `or`の中で定義した名前を外で使う | V3506 |
| `\|\|` / 定義の名前に`or` | V3100 / V3514 |

代わりの値は、左と同じ型にそろえておきましょう。違う型を書くと、`comparable`のような共通の型に推論されてしまいます。

## 関連
- [and](and.md) / [not](not.md) / [option](option.md) / [failure](failure.md)
