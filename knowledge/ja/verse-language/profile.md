# profile（処理時間をログに出す）

> 要約: この処理が重いのかを数字で確かめたい、というときに使える`profile`と、測り方で気をつける所を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 確認済み

## 書き方
```verse
# 断片
profile("find enemies"):
    for (E : Enemies) { Check(E) }
```

`profile("名前"):`で囲んだブロックの処理時間が、`名前 1.234500 ms`の形でログに出ます。ログのチャンネルはVerseProfileで、1回通るごとに1行です。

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

配列の合計にかかる時間を測る例です。`profile("探す {Count}")`のように、名前には埋め込みを書けます。中で作った束縛は、ブロックの中だけで使えます。

## 短い処理の測り方

短い処理は1回分が数百nsしかないので、`for`で数千回まわしたものを囲んで、回数で割ります。空のループも、1周で196 ns（VerseVM）/ 440 ns（BPVM）かかりました。

同じコードを7回ずつ測ると、別のセッションどうしでも、中央値の差はほとんどの項目で10%以内でした。

## 囲むと遅くなる書き方があります

VerseVMでは、ブロックの外の配列へ`set A += array{X}`を4,000回すると、`profile`の中で42 msかかりました。一方、`profile`で囲まずに`<suspends>`の関数へ直接書くと、16,000回でも1フレームに収まりました。

配列への追加の速さは、`profile`の結果だけで判断しないでください。

## 測れないもの

`<suspends>`の関数は中で呼べないので（V3512）、待つ処理の時間は測れません。

GetSecondsSinceEpochの差も代わりになりません。同じフレームの中では進まず、0になります。

また、Printを大量に出すとVerseのログが間引かれて一部が欠けるので、測るときは減らしてください。

## 確認したこと
- 確認済み: VerseVMとBPVMの両方のセッションで、ログに1行ずつ出ること。
- 片側だけ確認: VerseVMで、`profile`で囲むと配列への追加が遅くなること。

## 関連
- [effects](effects.md) / [suspends](suspends.md) / [for](for.md)
