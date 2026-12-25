# profile（処理時間をログに出す）

> 要約: この処理が重いのかを数字で確かめたい、というときに使える`profile`と、測り方で気をつける所を紹介します。
> 対象: UEFN v44.00

## 書き方
```verse
profile("find enemies"):
    for (E : Enemies) { Check(E) }
```

`profile("名前"):`で囲んだブロックの処理時間が、`名前 1.234500 ms`の形でログに出ます。ログのチャンネルはVerseProfileで、1回通るごとに1行です。VerseVMとBPVMのどちらのセッションでも同じように出ます。

## 使用例
（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

SumAll(Items:[]int)<transacts>:int =
    var Total:int = 0
    profile("sum {Items.Length}"):
        for (X : Items):
            set Total += X
    Total
```

配列の合計にかかる時間を測る例です。`profile("探す {Count}")`のように、名前には埋め込みを書けます。ブロックの中で定義した変数は、その中だけで使えます。

`profile`は式なので、中の最後の値を受け取れます。計算の結果を使いながら測りたいときは、次のように書きます。

```verse
Result := profile("sum"):
    SumAll(Items)
```

## 書ける形と書けない形
| 書いたもの | 結果 |
|---|---|
| 名前を省いた`profile:` | 通ります |
| 名前に`string`の変数や埋め込みを渡す | 通ります |
| 名前に数値や`message`を渡す | V3540 |
| 中身が空 | V3544 |
| `<computes>`の関数の中で使う | 通ります |
| 中で`return`や`break`を書く | 通ります |
| 中で失敗するかもしれない式を書く | `<decides>`の関数の中なら通ります |
| `if`の条件に`profile`だけを書く | V3513 |
| フィールドのデフォルト値で使う | V3675（関数の中だけ） |
| 中で`<suspends>`の関数を呼ぶ | V3512 |

## 短い処理の測り方

短い処理は1回分が数百nsしかないので、`for`で数千回まわしたものを囲んで、回数で割ります。空のループも、1周で196 ns（VerseVM）/ 440 ns（BPVM）かかりました。

同じコードを7回ずつ測ると、別のセッションどうしでも、中央値の差はほとんどの項目で10%以内でした。

## 囲むと遅くなる書き方があります

v44.00のVerseVMのセッションでは、ブロックの外の配列へ`set A += array{X}`を4,000回すると、`profile`の中で42 msかかりました。一方、`profile`で囲まずに`<suspends>`の関数へ直接書くと、16,000回でも1フレームに収まりました。

配列への追加の速さは、`profile`の結果だけで判断しないでください。

## 測れないもの

`<suspends>`の関数は中で呼べないので（V3512）、待つ処理の時間は測れません。

GetSecondsSinceEpochの差も代わりになりません。同じフレームの中では進まず、0になります。

また、Printを大量に出すとVerseのログが間引かれて一部が欠けるので、測るときは減らしてください。

## 関連
- [effects](effects.md) / [suspends](suspends.md) / [for](for.md)
