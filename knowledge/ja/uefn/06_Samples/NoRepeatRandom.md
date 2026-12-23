# 続けて同じ物を出さないランダム

> 要約: お題や曲、敵の種類をランダムに出したいけれど、同じ物が続くと困る、というときのサンプルです。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/Random }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# 全部が 1 回ずつ出てから、また混ぜ直す
shuffle_bag := class:
    Items:[]string
    var Bag:[]string = array{}
    var Previous:?string = false

    Draw()<transacts><decides>:string =
        if (Bag.Length = 0):
            Refill()
        Item := Bag[0]
        Rest := Bag.Slice[1]
        set Bag = Rest
        set Previous = option{Item}
        Item

    # 袋を作り直す。先頭が直前と同じなら後ろへ回す
    Refill()<transacts>:void =
        Mixed := Shuffle(Items)
        set Bag = Mixed
        if:
            Shown := Previous?
            Head := Mixed[0]
            Head = Shown
            Rest := Mixed.Slice[1]
        then:
            set Bag = Rest + array{Head}

# 一定の間隔で、お題を 1 つずつ出す
topic_announcer_component<public> := class<final_super>(component):
    @editable
    Topics<public>:[]string = array{"Jump", "Dance", "Crouch", "Sprint"}

    @editable
    IntervalSeconds<public>:float = 5.0

    MinInterval:float = 0.5

    OnSimulate<override>()<suspends>:void =
        Deck := shuffle_bag{Items := Topics}
        loop:
            if (Topic := Deck.Draw[]):
                Print("next: {Topic}")
            Sleep(Max(IntervalSeconds, MinInterval))
```

## 全体の流れ
1. `shuffle_bag`が、全部を混ぜた袋を持ちます。
2. `Draw`で先頭を1つ取り出し、空なら`Refill`で混ぜ直します。
3. componentは、一定の間隔で`Draw`して表示します。

引き方は`shuffle_bag`、いつ引くかはcomponentと分けています。袋は時間もentityも知らないので、ラウンドの開始やボタンで引く形にも、そのまま持っていけます。毎回`GetRandomInt`で選ぶ方法と違って、1周の間は全部が1回ずつ出ます。

## 解説
### 引いた状態を持つので、classにする
```verse
# 断片
shuffle_bag := class:
    Items:[]string
    var Bag:[]string = array{}
    var Previous:?string = false
```
残りの中身と直前に出た物は、呼ぶたびに書き換わります。structには`var`のフィールドを書けず、渡すたびにコピーにもなるので、classにしています（[struct](../../verse-language/struct.md)）。`Previous`がoptionなのは、最初の1回には直前が無いからです。

### 引けなければ失敗にして、途中の書き換えも戻す
```verse
# 断片
    Draw()<transacts><decides>:string =
        if (Bag.Length = 0):
            Refill()
        Item := Bag[0]
```
`Items`が空だと、`Refill`の後も袋は空で、`Bag[0]`が失敗します。`<decides>`が失敗すると、そこまでの`set`は`Refill`の中のぶんも含めて戻るので、中途半端な状態は残りません。呼ぶ側は空文字などの代わりの値を調べる必要がなく、`if (Topic := Deck.Draw[]):`と書くだけです（[decides](../../verse-language/decides.md)）。

### 中で呼ぶ関数にも、巻き戻せる指定が要る
```verse
# 断片
    Refill()<transacts>:void =
```
`Draw`は`<decides>`なので、中は失敗コンテキストです。指定の無い関数は巻き戻せないので、そこからは呼べません（V3512）。`Refill`に`<transacts>`を付けると呼べるようになり、`Refill`の書き換えは`Draw`の失敗と一緒に取り消されます。中で使う`Shuffle`も`<transacts>`です（[transacts](../../verse-language/transacts.md)）。

### 先頭を取り出すのは、残りを作り直す操作
```verse
# 断片
        Item := Bag[0]
        Rest := Bag.Slice[1]
        set Bag = Rest
        set Previous = option{Item}
        Item
```
配列の先頭は、2番目以降を`Slice[1]`で作って入れ直すと外せます。`Item`を先に受け取ってから袋を書き換え、直前の物も同じ場所で覚えます。引く入口が`Draw`の1つだけなので、`Previous`の更新漏れが起きません。

### 混ぜた結果は、条件の外で先に入れる
```verse
# 断片
        Mixed := Shuffle(Items)
        set Bag = Mixed
```
この2行は、並べ直しが要るかどうかに関係なく必ず行います。下の`if`の条件に入れてしまうと、先頭が直前と違う（いつもの）場合に条件が失敗して、袋への書き込みまで巻き戻ります。

### 並べ直すのは、全部そろったときだけ
```verse
# 断片
        if:
            Shown := Previous?
            Head := Mixed[0]
            Head = Shown
            Rest := Mixed.Slice[1]
        then:
            set Bag = Rest + array{Head}
```
直前があり、先頭が取れて、それが直前と同じ。どれが外れても「混ぜたまま使う」なので、1つの`if`にまとめています。同じになったときは引き直さず、先頭を後ろへ回します。引き直しのループが要らず、全部が1回ずつ出ることも崩れません。

### 袋の切れ目だけを直せば足りる
1周の中では同じ物が2回出ないので、続いてしまう可能性があるのは、前の袋の最後と次の袋の最初だけです（`Items`に重複が無い場合）。そのため`Draw`のたびに直前と比べる処理は置かず、`Refill`だけで調べています。

### 引けなくても、待つ行は通る
```verse
# 断片
        loop:
            if (Topic := Deck.Draw[]):
                Print("next: {Topic}")
            Sleep(Max(IntervalSeconds, MinInterval))
```
`Sleep`は`if`の外に置きます。中に入れると、`Topics`が空のときに一度も待たずにloopが回り続けます。`Max`は、間隔に0や負の値が入った場合の備えです。

## 置き方
1. 好きなentityに`topic_announcer_component`を付けます。
2. `Topics`に出したい物を重ならないように入れます。
3. `IntervalSeconds`に出す間隔を入れます。

## 「こうしたい」のとき
### 偏りは気にせず、直前だけ避けたい

```verse
# 断片
# 0 から Count-1 のうち、Previous 以外を同じ確率で選ぶ
PickExcept(Count:int, Previous:int)<transacts>:int =
    if (Count < 2):
        0
    else if (Previous < 0):
        GetRandomInt(0, Count - 1)
    else:
        Picked := GetRandomInt(0, Count - 2)
        if (Picked >= Previous) then Picked + 1 else Picked
```

Count-1個の中から選んで、直前の番号以降を1つずらします。引き直しのループが要りません。呼ぶ側は、返った番号を次の`Previous`に渡します。最初は-1です。

### プレイヤーごとに別の順番にしたい

```verse
# 断片
var Decks:[player]shuffle_bag = map{}

DrawFor(Player:player)<transacts><decides>:string =
    if (not Decks[Player]):
        set Decks[Player] = shuffle_bag{Items := Topics}
    Decks[Player].Draw[]

# PlayerRemovedEvent に購読させる
Forget(Gone:player):void =
    var Kept:[player]shuffle_bag = map{}
    for (Player->Deck : Decks, Player <> Gone):
        if (set Kept[Player] = Deck) {}
    set Decks = Kept
```

袋を人ごとに持ちます。抜けた人の袋は`Forget`で消してください。

## 気をつけること
2つだけだと、交互に出るようになります。続かないようにすると、次が読めてしまうわけです。

`Topics`に同じ文字が2つ入っていると、続けて出る可能性があります。

レア度のように出る確率を変えたい場合は、重み付きの抽選（[WeightedLoot](WeightedLoot.md)）を使ってください。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコードと、「こうしたい」の断片（サンプルに組み込んで確認）。
- 未検証: UEFNでの動き。

## 関連
- [Shuffle](../../verse-api/Verse/Random/Shuffle.md)
- [GetRandomInt](../../verse-api/Verse/Random/GetRandomInt.md)
- [WeightedLoot](WeightedLoot.md)
- [VoteSelect](VoteSelect.md)
