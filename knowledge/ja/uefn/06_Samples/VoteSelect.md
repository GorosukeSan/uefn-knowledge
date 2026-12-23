# 投票でステージやルールを決める

> 要約: 次のステージやルールを、遊ぶ人の投票で決めたいときに使います。ボタンを選択肢にして、締め切り後に一番多いものを実行します。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /Verse.org/Random }

# ボタンごとに「何番の選択肢か」を覚える
vote_listener := class:
    Owner:vote_select_device
    ChoiceIndex:int

    OnPressed(Agent:agent):void =
        Owner.RecordVote(Agent, ChoiceIndex)

vote_select_device := class(creative_device):

    @editable
    VoteButtons:[]button_device = array{}

    # 選ばれたら鳴らす。ボタンと同じ順に並べる
    @editable
    ResultTriggers:[]trigger_device = array{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    @editable
    VoteSeconds:float = 20.0

    var Votes:[player]int = map{}
    var Subscriptions:[]cancelable = array{}

    OpenText<localizes>:message = "投票してください"
    ResultText<localizes>(Number:int, Count:int):message = "{Number} 番に決定（{Count} 票）"

    OnBegin<override>()<suspends>:void =
        # 始め直しても前の状態が残らないようにする
        set Votes = map{}
        for (Button : VoteButtons):
            Button.Enable()
        for (Index -> Button : VoteButtons):
            Listener := vote_listener{Owner := Self, ChoiceIndex := Index}
            set Subscriptions += array{Button.InteractedWithEvent.Subscribe(Listener.OnPressed)}
        set Subscriptions += array{GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)}
        MessageDevice.Show(OpenText, ?DisplayTime := 3.0)
        Sleep(VoteSeconds)
        Close()
        Decide()

    OnEnd<override>():void =
        Close()

    # 締め切り。以後の押下は受け付けない
    Close():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        for (Button : VoteButtons):
            Button.Disable()

    # 押し直すと上書きになるので、1 人 1 票
    RecordVote(Agent:agent, ChoiceIndex:int):void =
        if (Player := player[Agent], set Votes[Player] = ChoiceIndex) {}

    OnPlayerRemoved(Player:player):void =
        var Remaining:[player]int = map{}
        for (Key -> Value : Votes, Key <> Player):
            if (set Remaining[Key] = Value) {}
        set Votes = Remaining

    CountVotes(ChoiceIndex:int):int =
        var Count:int = 0
        for (Key -> Value : Votes, Value = ChoiceIndex):
            set Count += 1
        Count

    Decide():void =
        var BestCount:int = -1
        var Winners:[]int = array{}
        for (Index -> Button : VoteButtons):
            Count := CountVotes(Index)
            if (Count > BestCount):
                set BestCount = Count
                set Winners = array{Index}
            else if (Count = BestCount):
                set Winners += array{Index}
        # 同票はくじ引き
        if (Winner := Winners[GetRandomInt(0, Winners.Length - 1)], Trigger := ResultTriggers[Winner]):
            MessageDevice.Show(ResultText(Winner + 1, BestCount), ?DisplayTime := 5.0)
            Trigger.Trigger()
```

## 全体の流れ
1. ボタンごとに`vote_listener`を作って購読し、番号を覚えさせます。
2. 締め切りまでの間、押した人の票を`Votes`に書きます。
3. 締め切って購読とボタンを止め、票を数えます。
4. 一番多い番号（同じ票数ならくじ）の`ResultTriggers`を鳴らします。

票は「人ごとに1つ」で持ち、番号ごとの合計は持ちません。合計は締め切りのときに数えれば足りるためです。

## 解説
### ボタンの番号は、購読する物に持たせる
```verse
# 断片
vote_listener := class:
    Owner:vote_select_device
    ChoiceIndex:int
```
`InteractedWithEvent`が渡すのは押した`agent`だけで、どのボタンかは分かりません。番号を持つobjectをボタンの数だけ作り、そのメソッドを購読すると、ボタンが何個あっても受ける関数は1つで済みます。`for (Index -> Button : VoteButtons)`の添字が、そのまま番号です。

### 1人1票は、mapの上書きで作る
```verse
# 断片
        if (Player := player[Agent], set Votes[Player] = ChoiceIndex) {}
```
キーが人なので、押し直すと値が置き換わるだけです。「投票済みか」を調べる分岐はいりません。`agent`が`player`でない場合も、`set`が失敗した場合も「何もしない」なので、1つの条件にまとめ、本体は空にしています。押し直しを禁じたい場合は、`not Votes[Player]`を条件に足します。

### 合計は、締め切りのときに数える
```verse
# 断片
        for (Key -> Value : Votes, Value = ChoiceIndex):
            set Count += 1
```
番号ごとの合計を別に持つと、押し直しや退出のたびに引き算が必要になり、どれか1つを忘れるとずれます。票の一覧から数え直せば、ずれようがありません。条件に`Value = ChoiceIndex`を置いているので、他の番号の票は本体に入りません（[for](../../verse-language/for.md)）。

### 締め切りは、何回呼んでも同じにする
```verse
# 断片
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
```
`Close`は、締め切りと`OnEnd`の両方から呼びます。解除したら配列を空にするので、2回目は解除する物がありません。`Close`と`Decide`はどちらも待たない関数なので、締め切ってから数え終わるまでの間に票が変わることもありません（[購読の寿命](../01_VerseLanguage/SubscriptionLifecycle.md)）。

### 同票は、候補を集めてから引く
```verse
# 断片
            if (Count > BestCount):
                set BestCount = Count
                set Winners = array{Index}
            else if (Count = BestCount):
                set Winners += array{Index}
```
「多ければ置き換え、同じなら足す」で、最多の番号が全部`Winners`に残ります。`BestCount`を`-1`から始めるので、最初の番号は0票でも必ず候補になります。先に並んだ方を勝ちにすると、同票のときに1番が有利になってしまいます。

### 当選と仕掛けを、1つの条件で取る
```verse
# 断片
        if (Winner := Winners[GetRandomInt(0, Winners.Length - 1)], Trigger := ResultTriggers[Winner]):
```
配列の読み取りは失敗する可能性があるので、番号とトリガーの両方が取れたときだけ進みます。番号が対応するトリガーが無ければ、表示も仕掛けも動きません。`GetRandomInt`は両端を含むので、上限は`Length - 1`です。`<transacts>`なので、条件の中でも呼べます（[GetRandomInt](../../verse-api/Verse/Random/GetRandomInt.md)）。

### 抜けた人の票は、残す分で作り直して消す
消さないと、もういない人の票で結果が決まることがあります。`OnPlayerRemoved`は、退出した人以外の票を新しいmapに写して入れ替えます。合計を別に持っていないので、直すのは票の一覧だけで済みます（[map](../../verse-language/map.md)）。

## 置き方
1. 選択肢の数だけボタンを置き、`VoteButtons`に順番に入れます。
2. 同じ数のトリガーを置き、`ResultTriggers`に同じ順番で入れます。それぞれのトリガーに、選ばれたときに動かす仕掛けをつなぎます。
3. HUDメッセージの仕掛けを`MessageDevice`に入れます。
4. `VoteSeconds`を決めます。

## 「こうしたい」のとき
### 全員が投票したらすぐ締め切りたい
```verse
# 断片: OnBegin の Sleep(VoteSeconds) を WaitForVotes() に替え、この関数を足す
    WaitForVotes()<suspends>:void =
        race:
            Sleep(VoteSeconds)
            loop:
                Sleep(0.5)
                Players := GetPlayspace().GetPlayers()
                Voted := for (Player : Players, Choice := Votes[Player]):
                    Choice
                if (Players.Length > 0, Voted.Length = Players.Length):
                    break
```
「時間切れ」と「全員投票済み」を`race`で競わせています。`for`の条件に`Votes[Player]`を置いているので、まだ投票していない人は`Voted`に入りません。配列の長さが、そのまま投票した人数です。

### 誰も投票しなかったら決まったものにしたい
```verse
# 断片: Decide の先頭に足す。誰も投票しなければ 1 番にする
        if (Votes.Length = 0, Default := ResultTriggers[0]):
            Default.Trigger()
            return
```
何もしない場合は、全部が0票の同点としてくじ引きになります。

## 気をつけること
`ResultTriggers`の数がボタンより少ないと、その番号が勝ったときは何も起こりません。数と順番をそろえてください。

`OnBegin`の先頭で`Votes`を空にし、ボタンを`Enable`しているのは、前回の票と、締め切りで無効にしたボタンを残さないためです。1回のゲームの中で何度も投票する場合も、同じように戻してから購読し直します。仕掛けを使い回すときの考え方は[プレイヤー参加とラウンド境界のライフサイクル](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)を参照してください。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。
- 未検証: UEFN での動き。

## 関連
- [人数がそろったら開始](CountdownStart.md)
- [プレイヤー退出・途中退出の後始末](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
