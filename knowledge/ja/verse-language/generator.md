# generator

> 要約: エンジンの検索で返ってきた結果の数を数えたい、添字で取りたい、というときの`generator`の扱い方を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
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
    # 配列に集めれば Length と添字が使える
    ToEntityArray(Source:generator(entity))<transacts>:[]entity =
        for (Item : Source):
            Item

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Children := ToEntityArray(Entity.FindDescendantEntities(entity))
        Print("count={Children.Length}")
```

FindDescendantEntitiesの結果を、`for`で配列に集めてから数えています。`for (X : Source)`で取り出すと結果は配列になるので、これだけで変換できます。

数える、添字で取る、何度も使う、のどれかをしたい場合は、先にこうしておきましょう。

## そのままではできないこと

`.Length`はV3506、添字の`G[0]`はV3509です。配列を`generator`の引数に渡して代用することもできません（V3509）。

自分でgeneratorを作る式もなく、`generator(int){}`はV3506になります。

型の別名は付けられますが、定義の名前には使えません（V3514）。型ごとのくわしい内容は[Verseのgenerator](../verse-api/Verse/generator/README.md)にまとめています。

## 関連
[for](for.md) ／ [array](array.md) ／ [Verseのgenerator](../verse-api/Verse/generator/README.md)
