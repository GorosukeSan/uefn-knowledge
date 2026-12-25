# 続けて成功するとコンボが増え、間があくと切れる

> 要約: 続けて成功した回数を人ごとに数え、最後の成功から一定の時間があいたら切りたいときに使います。得点に掛ける倍率も返します。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 1 人ぶんの、続いているコンボ。切れたら捨てて、次は新しく作る
combo_state := class<unique>:
    var Count:int = 0
    # この時刻までに次の成功が無ければ切れる
    var Deadline:float = 0.0

# ボタンたちの親 entity に 1 つ。人ごとのコンボを数える
combo_counter_component<public> := class<final_super>(component):
    # 最後の成功から、この秒数があくと切れる
    @editable
    WindowSeconds<public>:float = 4.0

    # 何回続くごとに倍率を上げるか
    @editable
    HitsPerStep<public>:int = 5

    @editable
    BonusPerStep<public>:float = 0.5

    @editable
    MaxMultiplier<public>:float = 3.0

    BrokenSignal:event(tuple(player, int)) = event(tuple(player, int)){}

    var States:[player]combo_state = map{}
    var Subscriptions:[]cancelable = array{}

    # 切れた人と、切れたときの回数を知らせる
    BrokenEvent<public>():listenable(tuple(player, int)) =
        BrokenSignal

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerRemovedEvent().Subscribe(Forget)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set States = map{}
        (super:)OnEndSimulation()

    # 成功するたびに呼ぶ。戻り値は増えたあとの回数
    AddSuccess<public>(Player:player):int =
        NewDeadline := GetSimulationElapsedTime() + WindowSeconds
        if (State := States[Player]):
            set State.Count += 1
            set State.Deadline = NewDeadline
            State.Count
        else:
            NewState := combo_state{Count := 1, Deadline := NewDeadline}
            if (set States[Player] = NewState) {}
            spawn{WaitForBreak(Player, NewState)}
            1

    GetCount<public>(Player:player)<transacts>:int =
        States[Player].Count or 0

    # 得点に掛ける倍率。続いていない人は 1.0
    GetMultiplier<public>(Player:player)<transacts>:float =
        if (Steps := Quotient[GetCount(Player), HitsPerStep]):
            Min(1.0 + BonusPerStep * Steps, MaxMultiplier)
        else:
            1.0

    # その場で切る。失敗したときや倒されたときにも呼べる
    BreakCombo<public>(Player:player):void =
        if (State := States[Player]):
            Forget(Player)
            BrokenSignal.Signal((Player, State.Count))

    # 期限まで待ち、そのときに期限が延びていたら、残りの時間をまた待つ
    WaitForBreak(Player:player, State:combo_state)<suspends>:void =
        loop:
            Remaining := State.Deadline - GetSimulationElapsedTime()
            if (Remaining <= 0.0):
                break
            Sleep(Remaining)
        # 待っている間に捨てられたコンボなら、何もしない
        if (Current := States[Player], Current = State):
            BreakCombo(Player)

    Forget(Player:player):void =
        var Kept:[player]combo_state = map{}
        for (Key -> Value : States, Key <> Player):
            if (set Kept[Key] = Value) {}
        set States = Kept

# ボタンの entity に、interactable_component と一緒に付ける
combo_button_component<public> := class<final_super>(component):
    @editable
    BasePoints<public>:int = 10

    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Interactable := Entity.GetComponent[interactable_component]):
            set Subscriptions = array{Interactable.SucceededEvent.Subscribe(OnSucceeded)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnSucceeded(Agent:agent):void =
        if:
            Player := player[Agent]
            Parent := Entity.GetParent[]
            Combo := Parent.GetComponent[combo_counter_component]
        then:
            Count := Combo.AddSuccess(Player)
            Multiplier := Combo.GetMultiplier(Player)
            if (Points := Round[BasePoints * Multiplier]):
                Print("{Count} コンボ、{Multiplier} 倍で {Points} 点")
```

## 全体の流れ
1. ボタンの操作が成功すると、`combo_button_component`が親の`AddSuccess`を呼びます。
2. `AddSuccess`は回数を1つ増やし、切れる時刻（`Deadline`）を今から`WindowSeconds`後に書き換えます。
3. コンボの1回目だけ、`WaitForBreak`を`spawn`します。期限まで待ち、延びていれば残りの時間をまた待ちます。
4. 期限を過ぎたら`BreakCombo`がコンボを捨てて、`BrokenEvent`で知らせます。
5. 呼んだ側は、増えたあとの回数と`GetMultiplier`の倍率で得点を決めます。

`combo_counter_component`は「何回続いているか」と「何倍か」だけを決めます。何を成功とみなすか、何点入れるかは呼ぶ側の仕事です。敵を倒す、コインを取る、的に当てる、のどれでも`AddSuccess`を呼べば使えます。

使った後に待たせたい場合は、反対の仕組みの[ボタンを押した人ごとに待ち時間を付ける](CooldownPerPlayer.md)を選んでください。

## 解説
### 成功のたびに、切れる時刻だけを書き換える
```verse
        if (State := States[Player]):
            set State.Count += 1
            set State.Deadline = NewDeadline
            State.Count
```
「4秒後に切る」処理を成功のたびに`spawn`すると、1回目の処理が2回目以降のコンボまで切ってしまいます。ここでは待つ処理を1コンボに1つだけにして、期限の時刻を共有しています。

`combo_state`は`class`なので参照です。mapから取り出した`State`を書き換えれば、待っている`WaitForBreak`からも新しい期限が見えます。mapに入れ直す必要もありません（[class](../../verse-language/class.md)）。

### 待ち終わったら、残りを計算し直す
```verse
        loop:
            Remaining := State.Deadline - GetSimulationElapsedTime()
            if (Remaining <= 0.0):
                break
            Sleep(Remaining)
```
待っている間に成功があると、`Sleep`が終わった時点で期限が先に延びています。残りを計算し直して、その分だけもう一度待ちます。延びていなければ残りは0以下なので、ループを抜けます。

成功を`event`で知らせ、`race`で`Sleep`と同時に待つ書き方でも作れます。時刻を持つ書き方なら、通知を待っていない瞬間の成功も取りこぼしません。`Signal`はためておかれないためです（[eventとtaskの意味](../01_VerseLanguage/EventAndTaskSemantics.md)）。

### 切る前に、自分のコンボかを確かめる
```verse
        if (Current := States[Player], Current = State):
            BreakCombo(Player)
```
待っている間に`BreakCombo`で切られ、すぐ次のコンボが始まっていることがあります。`States[Player]`があるかだけを見ると、前のコンボの処理が新しいコンボを切ってしまいます。

`combo_state`に`<unique>`を付けているので、`=`で「同じ物か」を比べられます（[unique](../../verse-language/unique.md)）。抜けた人の分と、componentが終わった後の分は、mapに無いのでこの条件で外れます。待っているタスクを止める仕組みを、別に用意しなくて済みます。

### 1回目と2回目以降は、elseで分ける
```verse
        else:
            NewState := combo_state{Count := 1, Deadline := NewDeadline}
            if (set States[Player] = NewState) {}
            spawn{WaitForBreak(Player, NewState)}
            1
```
外れる理由が「まだコンボが無い」の1つだけなので、`else`をそのまま1回目の処理にできます。`if`は値を返す式で、どちらの分岐でも、最後の行の回数が`AddSuccess`の戻り値になります。

先にmapへ書いてから`spawn`します。`spawn`したタスクは最初の待ちまでその場で進むので、`WindowSeconds`が0でも、登録済みのコンボとして切れます（[spawn](../../verse-language/spawn.md)）。

### 倍率は持たずに、回数から計算する
```verse
        if (Steps := Quotient[GetCount(Player), HitsPerStep]):
            Min(1.0 + BonusPerStep * Steps, MaxMultiplier)
        else:
            1.0
```
倍率を変数に持つと、増えたときと切れたときの両方で直すことになります。回数から毎回出せば、ずれません。デフォルトの値では、5回で1.5倍、10回で2倍、上限が3倍です。

`Quotient[]`は、`HitsPerStep`が0だと失敗します。その場合は`else`で1.0倍にするので、設定を間違えても得点は入ります（[Quotient](../../verse-api/Verse/Verse/README.md)）。

`GetCount`と`GetMultiplier`には`<transacts>`を付けています。`if`の条件からも呼べるので、「10回以上続いていたら」のような条件に並べられます。

### 消してから知らせる
```verse
        if (State := States[Player]):
            Forget(Player)
            BrokenSignal.Signal((Player, State.Count))
```
知らせを受けた側がその場で`AddSuccess`を呼んでも、新しいコンボとして1回目から始まります。先に知らせると、増やした直後に`Forget`で消えてしまいます。消した後も`State`は手元にあるので、切れたときの回数を渡せます。

抜けた人は`Forget`だけを呼び、知らせは出しません。もういない人のために音や表示を出さないためです。

### 倒されても、コンボの持ち主は変わらない
mapのキーは`player`なので、復帰で体が替わってもコンボは続きます。ただし時間は止まらないので、復帰までに`WindowSeconds`を過ぎれば切れます。倒された時点で切るなら、`BreakCombo`を呼びます。

## 置き方
1. 親のentityを作り、`combo_counter_component`を付けます。
2. その子にボタンのentityを作り、メッシュ、`basic_interactable_component`、`combo_button_component`を付けます。
3. ボタンは親の直接の子にします。コードは`GetParent`で1つ上だけを見ています。
4. `WindowSeconds`に、次の成功まで待つ秒数を入れます。
5. `HitsPerStep`、`BonusPerStep`、`MaxMultiplier`で倍率の上がり方を決めます。

## 「こうしたい」のとき
### 切れたときに何かしたい
```verse
# 同じ entity の別の component。解除は OnEndSimulation で行う
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Combo := Entity.GetComponent[combo_counter_component]):
            set Subscriptions = array{Combo.BrokenEvent().Subscribe(OnBroken)}

    OnBroken(Player:player, Count:int):void =
        if (Count >= 10):
            Print("{Count} コンボで終わり")
```
値が2つの`tuple`のイベントは、引数が2つの関数で受けられます。

### 失敗したらすぐ切りたい
```verse
# 外れの的などから呼ぶ
    OnMissed(Agent:agent):void =
        if:
            Player := player[Agent]
            Parent := Entity.GetParent[]
            Combo := Parent.GetComponent[combo_counter_component]
        then:
            Combo.BreakCombo(Player)
```
コンボが無い人に呼んでも何も起きず、知らせも出ません。

### 一番長く続いた回数を残したい
```verse
# combo_counter_component に足す
    var BestCounts:[player]int = map{}

    RecordBest(Player:player, Count:int):void =
        if (Count > (BestCounts[Player] or 0)):
            if (set BestCounts[Player] = Count) {}
```
`BreakCombo`の`Forget(Player)`の前で`RecordBest(Player, State.Count)`を呼びます。`Forget`はコンボが切れるたびに通るので、最高記録はそこでは消しません。抜けた人の記録は、`PlayerRemovedEvent`に別の関数をサブスクライブして消してください。

## 気をつけること
- このサンプルの得点は、ログに出すだけです。画面に出す場合は[プレイヤーごとの得点を画面に出す](ScoreHud.md)の`AddScore`のような関数に渡してください。
- `Sleep`は指定の時間が過ぎた後の更新で戻るので、切れるのは期限のちょうどその瞬間より少し後です（[同フレームの処理順とSleepの使い分け](../01_VerseLanguage/FrameTimingAndSleep.md)）。
- `Round[]`は、ちょうど0.5のとき偶数の側に丸めます。必ず切り上げたい場合は[Round](../../verse-api/Verse/Verse/Round.md)を見てください。
- ラウンドが変わるときに0から始めたい場合は、全員に`BreakCombo`を呼びます。

## 関連
- [ボタンを押した人ごとに待ち時間を付ける](CooldownPerPlayer.md)
- [世代番号で古い処理を無効にする](../01_VerseLanguage/SpawnGenerationGuard.md)
- [プレイヤーごとの得点を画面に出す](ScoreHud.md)
