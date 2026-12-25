# event.Signal

> 要約: 合図を送ります。渡した値が、その時点で待っている全員と、登録された関数の全部に届きます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

score_component<public> := class<final_super>(component):
    var<private> Score<public>:int = 0
    ScoreChangedSource<private><final>:event(int) = event(int){}
    ScoreChangedEvent<public><final>:listenable(int) = MakeProxyListenable(ScoreChangedSource)

    Add<public>(Points:int):void =
        # 値を変えてから知らせる
        set Score += Points
        ScoreChangedSource.Signal(Score)
```

`Signal`の前に`Score`を書き換えています。受ける側は、合図を受けた時点で新しい点数を読めます。順番を逆にすると、受けた側が古い点数を読んでしまいます。

## 動きと注意点
待っている処理は、待ち始めた順に1つずつ再開します。それぞれが次に待つ所まで進んでから、次の処理に移ります。1つだけを再開させることはできません。

登録された関数は、普通は`Signal`の次の行へ進む前に呼び終わっています。そのため、受け手に重い処理があると、送った側の続きも待たされます。

`Await`で待っていた側では、話が変わります。再開した直後には、登録した関数がまだ呼ばれていないことがあります。`race`の中の処理から`Signal`して、それを待っていた別の処理が先に終わった場合も同じです。Verse VMを使わないセッションでは、`race`を抜けた直後にはまだ呼ばれておらず、少しあとに1回呼ばれました（v44.10）。

関数が書き換えた結果は、`Signal`の次の行で読みます。待っていた側では、`Await`の戻り値の方を使います。

受け手の中から、同じ`event`をもう一度`Signal`するのも避けます。合図が終わりなく続いたり、合図を受け取れない処理が出たりすることがあります。

## 宣言
```verse
# Concurrently resumes the tasks that were suspended by `Await` calls before this call to `Signal`.
# 
# Tasks are resumed in the order they were suspended. Each task will perform as much work as it can until it encounters a blocking call, whereupon it will transfer control to the next suspended task.
Signal<native><override>(Val:t):void
```
