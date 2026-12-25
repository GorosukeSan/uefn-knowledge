# 人数が均等になるようにチームへ分ける

> 要約: 開始時に全員を混ぜて同じ人数ずつのチームに分け、途中から来た人は少ない方のチームへ入れたいときに使います。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Teams }
using { /Verse.org/Random }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# シーンに 1 つ置く
team_balance_component<public> := class<final_super>(component):
    # 使うチームの数。島の設定のチーム数以下にする
    @editable
    TeamCount<public>:int = 2

    var Subscriptions<private>:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)}
            ShuffleTeams()

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    # 今いる全員を混ぜて、順番に配り直す。ラウンドの切れ目に外から呼んでもよい
    ShuffleTeams<public>():void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            Collection := Playspace.GetTeamCollection()
            GameTeams := GetGameTeams(Collection)
            Order := Shuffle(Playspace.GetPlayers())
            for:
                Index -> Player : Order
                TeamIndex := Mod[Index, GameTeams.Length]
                Team := GameTeams[TeamIndex]
            do:
                if (Collection.AddToTeam[Player, Team]) {}

    # 途中参加の人は、いちばん少ないチームへ入れる
    OnPlayerAdded<private>(Player:player):void =
        if:
            Playspace := Entity.GetPlayspaceForEntity[]
            Team := FindSmallestTeam[Playspace, Player]
            Playspace.GetTeamCollection().AddToTeam[Player, Team]
        then:
            Print("少ない方のチームに入れた")

    # Ignored は数えない人。チームが 1 つも無ければ失敗する
    FindSmallestTeam<private>(Playspace:fort_playspace, Ignored:player)<transacts><decides>:team =
        GameTeams := GetGameTeams(Playspace.GetTeamCollection())
        var Smallest:team = GameTeams[0]
        var SmallestCount:int = CountMembers(Playspace, Smallest, Ignored)
        for:
            Team : GameTeams
            Count := CountMembers(Playspace, Team, Ignored)
            Count < SmallestCount
        do:
            set Smallest = Team
            set SmallestCount = Count
        Smallest

    CountMembers<private>(Playspace:fort_playspace, Team:team, Ignored:player)<transacts>:int =
        Collection := Playspace.GetTeamCollection()
        Members := for (Player : Playspace.GetPlayers(), Player <> Ignored, Collection.IsOnTeam[Player, Team]):
            Player
        Members.Length

    # 先頭から TeamCount 個のチーム
    GetGameTeams<private>(Collection:fort_team_collection)<transacts>:[]team =
        for (Index -> Team : Collection.GetTeams(), Index < TeamCount):
            Team
```

## 全体の流れ
1. 始まったら参加の通知をサブスクライブし、すぐに`ShuffleTeams`で今いる全員を分けます。
2. `ShuffleTeams`は全員の順番を混ぜて、トランプを配るように1人ずつ順にチームへ入れます。
3. 途中で人が来たら、チームごとの人数を数えて、いちばん少ないチームへ入れます。

開始時と途中参加で、分け方を変えています。開始時は全員を動かしてよいので、配り直せば人数の差は必ず1人以内になります。途中参加では、遊んでいる人を動かしたくありません。そこで、新しく来た1人の行き先だけを選びます。

## 解説
### 人数は覚えずに、毎回数える
```verse
        Members := for (Player : Playspace.GetPlayers(), Player <> Ignored, Collection.IsOnTeam[Player, Team]):
            Player
        Members.Length
```
人数を自分の変数で持つと、退出やほかの仕掛けによるチーム変更のたびに合わせる必要があります。1か所でも忘れると、ずっとずれたままです。所属はチームの側が知っているので、要るときに聞いて数えれば、退出の通知をサブスクライブしなくても済みます。

`for`は値の配列を返し、条件から外れた人は配列に入りません。そのため、残った配列の長さがそのまま人数です。判定を本体の`if`に移すと、外れた人の分も要素が1つできて、いつも全員の数になってしまいます（[for](../../verse-language/for.md)）。

`GetPlayers()`から数えているので、AIの参加者は人数に入りません。

### 来た本人は数えない
```verse
            Team := FindSmallestTeam[Playspace, Player]
```
途中参加の人は、島の設定で先にどこかのチームへ入っていることがあります。本人も数えると、そのチームが1人多く見えて、行き先が変わってしまいます。`Ignored`として外しておけば、先に入っていてもいなくても結果は同じです。

### いちばん少ないチームを探す
```verse
        for:
            Team : GameTeams
            Count := CountMembers(Playspace, Team, Ignored)
            Count < SmallestCount
        do:
            set Smallest = Team
            set SmallestCount = Count
```
より少ないチームを見つけたときだけ、候補を差し替えます。外れたチームには何もしないので、比較は`for`の条件に置いています。条件は要素ごとに調べ直されるため、前の回に書き換えた`SmallestCount`と比べられます。

比較が`<`なので、同じ人数のときは番号の小さいチームが残ります。

### 余りを使って順番に配る
```verse
                TeamIndex := Mod[Index, GameTeams.Length]
```
2チームなら`Index`が0、1、2、3と進むのに合わせて、0、1、0、1と繰り返します。`Mod`は0で割ると失敗する関数です。もし使えるチームが1つも無ければ、条件が外れて誰も動きません。

先に`Shuffle`で混ぜているのは、そのまま配ると、組み合わせが`GetPlayers()`の並びだけで決まってしまうからです。

### `AddToTeam`を`not`で調べない
```verse
                if (Collection.AddToTeam[Player, Team]) {}
```
`AddToTeam`は失敗する可能性がある関数なので、`if`の条件で呼びます。ここで「失敗したときだけ知らせたい」と`if (not Collection.AddToTeam[…])`にするのは間違いです。`not`の中で成功した書き換えはロールバックされるので、チームが変わりません（[not](../../verse-language/not.md)）。

失敗するのは、渡したチームがその`fort_team_collection`のモノでないときです。ここでは同じ`Collection`から取ったチームを渡しているので、空の`{}`にしています。

### 途中参加の3行は、1つのifに並べる
```verse
        if:
            Playspace := Entity.GetPlayspaceForEntity[]
            Team := FindSmallestTeam[Playspace, Player]
            Playspace.GetTeamCollection().AddToTeam[Player, Team]
        then:
```
どれが失敗しても「チームを変えない」で同じなので、ネストせずに並べています。`AddToTeam`はいちばん後ろなので、後の条件が外れてロールバックされることもありません。

## 置き方
1. 島の設定で、チームの数を`TeamCount`以上にします。
2. シーンにentityを1つ置き、`team_balance_component`を付けます。
3. `TeamCount`に使うチームの数を入れます。`GetTeams()`の先頭から、その数だけ使います。

## 「こうしたい」のとき
### ラウンドごとに分け直したい
`using { /Fortnite.com/Game }`を足し、`OnBeginSimulation`の`ShuffleTeams()`を消して、ラウンド開始のサブスクライブに替えます。

```verse
        # OnBeginSimulation の if の後に足す
        if (Manager := Entity.GetFortRoundManager[]):
            set Subscriptions += array{Manager.SubscribeRoundStarted(OnRoundStarted)}

    OnRoundStarted<private>()<suspends>:void =
        ShuffleTeams()
```
`SubscribeRoundStarted`は、ラウンドの途中でサブスクライブするとすぐに呼ばれます。そのため、最初の1回を別に呼ぶ必要はありません。

### 誰かが抜けて差が開いたら、1人移したい
元のコードは、抜けた後の偏りを次に来た人で埋めます。待たずに直す場合は、退出もサブスクライブします。

```verse
            # OnBeginSimulation のサブスクライブを差し替える
            set Subscriptions = array:
                Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)
                Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnPlayerRemoved<private>(Leaving:player):void =
        if:
            Playspace := Entity.GetPlayspaceForEntity[]
            Smallest := FindSmallestTeam[Playspace, Leaving]
            Mover := FindMover[Playspace, Smallest, Leaving]
            Playspace.GetTeamCollection().AddToTeam[Mover, Smallest]
        then:
            Print("多い方から 1 人移した")

    # Smallest より 2 人以上多いチームにいる人を 1 人選ぶ
    FindMover<private>(Playspace:fort_playspace, Smallest:team, Leaving:player)<transacts><decides>:player =
        Limit := CountMembers(Playspace, Smallest, Leaving) + 2
        Movers := for:
            Player : Playspace.GetPlayers()
            Player <> Leaving
            Team := Playspace.GetTeamCollection().GetTeam[Player]
            CountMembers(Playspace, Team, Leaving) >= Limit
        do:
            Player
        Movers[0]
```
差が1人のときに移すと、多い方と少ない方が入れ替わるだけです。そこで2人以上の差を条件にしています。当てはまる人がいなければ`Movers[0]`が失敗して、何も起きません。

遊んでいる途中でチームが変わると、移された人は戸惑います。人数の差が勝敗に響くルールのときだけ使うのがオススメです。

## 気をつけること
- `GetTeams()`の番号は0から始まり、画面に出るチーム番号は1から始まります（[チームで、場所ごとに対象のプレイヤーを分ける](../04_Gameplay_Platform/TeamsAsIsolationZones.md)）。
- チームに入れる相手は`agent`で、キャラクターではありません。復帰に合わせた処理は、このサンプルには入れていません。
- ほかの仕掛けでもチームを変える場合は、変える場所を1つにまとめてください。後から変えた方のチームになります。
- 区画ごとに音や演出を分ける目的でチームを使うなら、人数ではなく番号で決める[チームで、場所ごとに対象のプレイヤーを分ける](../04_Gameplay_Platform/TeamsAsIsolationZones.md)の形を選んでください。

## 関連
- [範囲に居続けたチームが陣地を取る](CaptureZone.md)
- [プレイヤーの参加と、ラウンドの開始・終了の処理](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)
- [fort_team_collection](../../verse-api/Fortnite/fort_team_collection/README.md)
