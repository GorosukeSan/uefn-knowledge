# 全部集めたらゴールが開く

> 要約: 散らばった物を全部集めた人だけがゴールできる、という仕掛けを作りたいときに使います。残りの数を画面の表示に渡せます。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

# 1 人ぶんの数。表示に渡す
collect_count<public> := struct<computes>:
    Player<public>:player
    Remaining<public>:int
    Total<public>:int

# 集める物とゴールの、共通の親 entity に 1 つ。誰がどれを取ったかを覚える
collect_tracker_component<public> := class<final_super>(component):
    ChangedSignal:event(collect_count) = event(collect_count){}

    var Items:[]entity = array{}
    var Taken:[player][]entity = map{}
    var Subscriptions:[]cancelable = array{}

    # 数が変わったら知らせる
    ChangedEvent<public>():listenable(collect_count) =
        ChangedSignal

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Items = for (Child : Entity.GetEntities(), Child.GetComponent[collect_item_component]):
            Child
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerRemovedEvent().Subscribe(Forget)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set Taken = map{}
        (super:)OnEndSimulation()

    # 呼ぶ側は集める物。同じ物は 1 人 1 回しか数えない
    Collect<public>(Player:player, Item:entity):void =
        Mine := Taken[Player] or array{}
        if (not Mine.Find[Item], set Taken[Player] = Mine + array{Item}):
            ChangedSignal.Signal(GetCount(Player))

    GetCount<public>(Player:player)<reads>:collect_count =
        collect_count{Player := Player, Remaining := GetRemaining(Player), Total := Items.Length}

    GetRemaining<public>(Player:player)<reads>:int =
        Mine := Taken[Player] or array{}
        Rest := for (Item : Items, not Mine.Find[Item]):
            Item
        Rest.Length

    # 全部集めた人なら成功する
    IsComplete<public>(Player:player)<decides><reads>:void =
        Items.Length > 0
        GetRemaining(Player) = 0

    # 抜けた人の分を除いて、map を作り直す
    Forget(Leaving:player):void =
        var Kept:[player][]entity = map{}
        for (Player -> Mine : Taken, Player <> Leaving):
            if (set Kept[Player] = Mine) {}
        set Taken = Kept

# 集める物の entity に付ける
collect_item_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array{Mesh.EntityEnteredEvent.Subscribe(OnEntered)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        if:
            Agent := Other.GetComponent[possessable_component].Agent?
            Player := player[Agent]
            Tracker := Entity.GetParent[].GetComponent[collect_tracker_component]
        then:
            Tracker.Collect(Player, Entity)

# ゴールの entity に付ける。集め終わった人だけが操作できる
collect_goal_component<public> := class<final_super>(basic_interactable_component):
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Subscriptions = array{SucceededEvent.Subscribe(OnReached)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    CanInteract<override>(Agent:agent)<decides><reads>:void =
        (super:)CanInteract[Agent]
        Tracker := Entity.GetParent[].GetComponent[collect_tracker_component]
        Tracker.IsComplete[player[Agent]]

    # ゴールしたときの処理をここに書く
    OnReached(Agent:agent):void =
        Print("ゴールしました")
```

## 全体の流れ
1. 開始時に`collect_tracker_component`が、直接の子から集める物を数えます。
2. 集める物に触れると、親の`collect_tracker_component`に「この人がこれを取った」と伝えます。
3. 初めて取った物なら記録して、残りの数を`ChangedEvent`で知らせます。
4. ゴールを操作できるかは`CanInteract`が決め、残りが0の人だけを通します。

記録は1人ずつです。ほかの人が先に取っても自分の分は減らないので、集める物は消さずに置いたままにします。

[触れるとコインが増えて、少し後に復活する](CoinPickup.md)は枚数を増やす物で、同じコインを何度でも数えます。こちらは「どれを取ったか」を覚えて、全部そろったかを見ます。

## 解説
### 数ではなく、取った物を覚える
```verse
    var Taken:[player][]entity = map{}
```
数だけを足していくと、同じ物に2回触れただけで2個になります。取った物のentityを覚えておけば、`Find`で「もう取ったか」が分かり、残りの数もそこから出せます。

mapのキーは体ではなく`player`です。復帰すると体は別のentityになりますが、`player`は同じなので、倒されても集めた分は残ります。

### 「まだ取っていない」と「記録できた」を1つの条件にする
```verse
        Mine := Taken[Player] or array{}
        if (not Mine.Find[Item], set Taken[Player] = Mine + array{Item}):
            ChangedSignal.Signal(GetCount(Player))
```
取った後なら後ろの`set`まで進まず、知らせも出ません。どちらが外れても何もしないので、`if`を分けずに並べています。知らせを`if`の本体に置くのは、記録が決まってから数えるためです。

### 残りは、毎回数え直す
```verse
        Rest := for (Item : Items, not Mine.Find[Item]):
            Item
        Rest.Length
```
残りの数を変数で持つと、取った物の記録と合わせて同じ情報を2か所に持つことになり、片方を直し忘れるとずれます。`for`は条件を通った物だけの配列を返すので、その長さが残りの数です。

### 0個のときは、集め終わりにしない
```verse
        Items.Length > 0
        GetRemaining(Player) = 0
```
集める物が1つも見つからないと、残りは最初から0です。置き方を間違えたときにゴールが開いたままにならないように、`Items.Length > 0`を先に並べています。`<decides>`の関数は、並んだ行が全部成功したときだけ成功します。

### ゴールは、操作の前に断る
```verse
        (super:)CanInteract[Agent]
        Tracker := Entity.GetParent[].GetComponent[collect_tracker_component]
        Tracker.IsComplete[player[Agent]]
```
`CanInteract`は操作できるかを1人ずつ決めるので、同じゴールが、集め終わった人には開いていて、ほかの人には閉じている形になります。`(super:)`の行を省くと、`Disable`などの親側の判定を飛ばしてしまいます（[CanInteract](../../verse-api/Verse/interactable_component/CanInteract.md)）。

`CanInteract`は`<reads>`なので、中から呼ぶ`IsComplete`と`GetRemaining`も`<reads>`にそろえています。

### 表示に渡すstructには、computesを付ける
```verse
collect_count<public> := struct<computes>:
    Player<public>:player
    Remaining<public>:int
    Total<public>:int
```
「誰の・残りいくつ・全部でいくつ」を1つにして渡すので、受ける側は値を取得し直さずに表示できます。`<computes>`が無いと、`<reads>`の`GetCount`の中でこの`struct`を作る所がV3512になります（[struct](../../verse-language/struct.md)）。

### 取りこぼせないので、Subscribeで受ける
```verse
            set Subscriptions = array{Mesh.EntityEnteredEvent.Subscribe(OnEntered)}
```
[触れるとコインが増えて、少し後に復活する](CoinPickup.md)は、取られた後の重なりを無視したいので`Await`のループでした。こちらは2人が続けて触れたら、2人とも記録します。1件ごとに処理が終わって待ち時間も無いので、`Subscribe`が合っています。その代わり、解除を`OnEndSimulation`に書きます。

### 抜けた人の分を消す
`PlayerRemovedEvent`を受けて、残す人だけでmapを作り直します。入り直した人は最初からです。途中から入った人には記録がまだ無いので、`or array{}`で空から始まります。

## 置き方
1. 空のentityを作り、`collect_tracker_component`を付けます。
2. その直接の子に、集める物のentityを並べます。`mesh_component`と`collect_item_component`を付け、メッシュは重なり（Overlap）のものを使います。
3. 同じく直接の子にゴールのentityを作り、`mesh_component`と`collect_goal_component`を付けます。
4. ゴールの`CannotInteractMessage`に、「まだ残っています」などの文面を入れます。
5. ゴールしたときの処理を`OnReached`に書きます。

## 「こうしたい」のとき
### 全員で協力して集めたい
`collect_tracker_component`の`Taken`・`Collect`・`GetRemaining`を差し替えます。

```verse
    var Taken:[]entity = array{}

    Collect<public>(Player:player, Item:entity):void =
        if (not Taken.Find[Item]):
            set Taken += array{Item}
            Hide(Item)
            if (Playspace := Entity.GetPlayspaceForEntity[]):
                for (Member : Playspace.GetPlayers()):
                    ChangedSignal.Signal(GetCount(Member))

    # 誰かが取った物は、全員の前から消す
    Hide(Item:entity):void =
        if (Mesh := Item.GetComponent[mesh_component]):
            set Mesh.Visible = false
            set Mesh.Queryable = false

    # 残りは全員で同じ数
    GetRemaining<public>(Player:player)<reads>:int =
        Rest := for (Item : Items, not Taken.Find[Item]):
            Item
        Rest.Length
```
取った物を全員で1つの配列にします。1つ取るごとに全員の残りが減るので、知らせも全員分を出します。取った物はもう誰にも要らないため、`Hide`で見た目と当たり判定を消します。

記録が人ごとではないので、`Forget`と`PlayerRemovedEvent`のサブスクライブは消します。`OnEndSimulation`は`set Taken = array{}`に変えます。抜けた人が取った分も残るので、途中で人が減ってもゴールできなくなることはありません。集める物とゴールのcomponentは、そのまま使えます。

### 残りの数をバーで出したい
[進み具合をバーで出す](ProgressBarHud.md)の`progress_bar_hud_component`から見本の`OnSimulate`を消して、同じentityに付けます。

```verse
# collect_tracker_component・progress_bar_hud_component と同じ entity に付ける
collect_hud_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if:
            Tracker := Entity.GetComponent[collect_tracker_component]
            Playspace := Entity.GetPlayspaceForEntity[]
        then:
            set Subscriptions = array:
                Tracker.ChangedEvent().Subscribe(Show)
                Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)

    OnSimulate<override>()<suspends>:void =
        # ほかの component の開始が済むのを、1 フレーム待つ
        Sleep(0.0)
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                OnPlayerAdded(Player)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnPlayerAdded(Player:player):void =
        if (Tracker := Entity.GetComponent[collect_tracker_component]):
            Show(Tracker.GetCount(Player))

    Show(Count:collect_count):void =
        if (Bar := Entity.GetComponent[progress_bar_hud_component], Count.Total > 0):
            Collected := Count.Total - Count.Remaining
            Bar.SetProgress(Count.Player, (Collected * 1.0) / (Count.Total * 1.0))
```
数が変わったときと、最初と、途中から入ったときに描きます。文字で出す場合も、`Count.Remaining`を受け取るのは同じ`Show`です。

### ラウンドごとに最初から集めさせたい
```verse
# using { /Fortnite.com/Game } を足し、OnBeginSimulation の最後に足す
        if (Manager := Entity.GetFortRoundManager[]):
            set Subscriptions += array{Manager.SubscribeRoundEnded(OnRoundEnded)}

# class に足す
    OnRoundEnded():void =
        set Taken = map{}
        # 表示にも、最初からになったことを知らせる
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                ChangedSignal.Signal(GetCount(Player))
```
記録を空にするだけだと、バーなどの表示は前のラウンドのまま残ります。そのため、全員の分を知らせ直しています。

協力の形では、`map{}`を`array{}`に変えます。隠したメッシュの`Visible`と`Queryable`も`true`に戻してください。

## 気をつけること
- 数えるのは直接の子だけです。別のentityの下に入れた物は、数にも入らず、取っても記録されません。
- 集める物は開始時に1回だけ数えます。途中で消した物は残りの数に入ったままなので、集め終わらなくなります。
- 取った物は、取った人の画面にも残ります。取った人にだけ消して見せたい場合は、見た目のentityを実行時に作って`SetPresentableToPlayers`で出し分けます（[実行時のentity生成・プレハブ・追従・後片付け](../02_SceneGraphDesign/RuntimeEntityConstruction.md)の3）。
- 記録はセッションの間だけです。次に遊ぶときも残したい場合は[セーブデータ（persistable）の読み書きとスキーマ変更](../01_VerseLanguage/SaveDataPatterns.md)を見てください。

## 関連
- [鍵を取った人だけが開けられるドア](KeyAndDoor.md)
- [進み具合をバーで出す](ProgressBarHud.md)
- [プレイヤー退出・途中退出の後始末](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
