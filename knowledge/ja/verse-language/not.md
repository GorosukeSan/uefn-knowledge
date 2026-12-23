# not

> 要約: 「まだ持っていなければ」のような反対の条件を書きたい、でも`not Flag`はエラーになる、というときの`not`の使い方を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
not Flag?
not A = B
not Items[0]
```

`not`は、中の失敗する可能性がある式が失敗したら成功し、成功したら失敗する前置の演算子です。比較より弱く結びつくので、`not N = 5`は`not (N = 5)`になります。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# 名前がまだ無いときだけ成功する
RequireNew(Names:[]string, Name:string)<decides><transacts>:void =
    not Names.Find[Name]

Toggle(B:logic)<computes>:logic =
    logic{not B?}
```

RequireNewは、名前の配列にまだ同じ名前が無いときだけ成功します。同じ人を二重に登録したくない場面などで使えます。`<decides><computes>`の関数の中でも`not`は使えます。

Toggleのように、logicを反転した値が欲しい場合は`logic{not A?}`の形で書きます。`not Flag`と`?`を抜かして書くことはできません。

## 中でしたことは残りません

`not`の中の`set`は、中が成功しても失敗しても残りません。束縛した名前も外では使えず、V3506になります。

`not (X := A[0])`の後でXを使いたくなるかもしれませんが、値を後で使いたいときは`if ... else`にしましょう。

## よく出るエラー
| 書いたもの | 結果 |
|---|---|
| `not 1`、`not A`（`A:logic`） | V3513（`not A?`と書きます） |
| 失敗コンテキストの外の`not` | V3512 |
| `not`の中で`<suspends>`の関数 | V3512 |
| `!` | V3100（`and` `or` `not`を使います） |
| `not`を定義の名前にする | V3100 |

`not not A?`は書けます。

## 確認したこと
- 確認済み（v44.10）: `not`の中の`set`が残らないことと、`not not`で成功した後の`set`が、UEFNのセッションでも同じだったこと。

## 関連
- [and](and.md) / [or](or.md) / [logic](logic.md) / [failure](failure.md)
- [制御フローの落とし穴](../uefn/01_VerseLanguage/ControlFlowPitfalls.md)
