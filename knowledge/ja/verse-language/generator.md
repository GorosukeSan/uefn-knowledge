# generator

> 要約: エンジンの検索で返ってきた結果の数を数えたい、インデックスで取りたい、というときの`generator`の扱い方を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
F(Source:generator(entity)):void
```

`generator(t)`は、`for`で順に取り出すことだけができる要素の並びの型です。エンジンの検索APIの戻り値に使われています。

型は`generator(int)`のように丸かっこで書きます。角かっこで書くとV3511です。

## 配列に集めて使う
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

child_counter_component := class<final_super>(component):
    # 配列に集めれば Length とインデックスが使える
    ToEntityArray(Source:generator(entity))<transacts>:[]entity =
        for (Item : Source):
            Item

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Children := ToEntityArray(Entity.FindDescendantEntities(entity))
        Print("count={Children.Length}")
```

FindDescendantEntitiesの結果を、`for`で配列に集めてから数えています。`for (X : Source)`で取り出すと結果は配列になるので、これだけで変換できます。

数える、インデックスで取る、何度も使う、のどれかをしたい場合は、先にこうしておきましょう。

要素の型ごとに関数を書きたくない場合は、型を引数から決める形にします。

```verse
ToArray(Source:generator(t) where t:type):[]t =
    for (Item : Source) { Item }
```

最初の1つだけ欲しいときは、配列にしなくても[first](for.md#最初の1つだけ欲しいとき)で取り出せます。

## そのままではできないこと

`.Length`はV3506、インデックスの`G[0]`はV3509です。配列を`generator`の引数に渡して代用することもできません（V3509）。

自分でgeneratorを作る式もなく、`generator(int){}`はV3506になります。

| 書いたもの | 結果 |
|---|---|
| `for (X : Source, X > 1)` | OK。絞り込みは配列と同じ |
| `for (I -> X : Source)` | 通るが、Iはインデックスではなく、Xと同じ要素になる |
| `Items:[]int = Source` | V3509。`for`で集める |
| `generator(player)`を`generator(agent)`として渡す | OK。逆はできない（V3510など） |
| `var`、classのフィールド、`?generator(int)` | OK |
| `@editable`のフィールド | V3604 |
| `Source1 = Source2`の比較 | V3509 |

`ints := generator(int)`のように、型の別名も付けられます。型ごとのくわしい内容は[Verseのgenerator](../verse-api/Verse/generator/README.md)にまとめています。

## 関連
[for](for.md) ／ [array](array.md) ／ [Verseのgenerator](../verse-api/Verse/generator/README.md)
