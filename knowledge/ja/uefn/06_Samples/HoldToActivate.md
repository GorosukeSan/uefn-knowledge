# その場にとどまると作動する仕掛け

> 要約: 印の上に3秒立つと扉が開く、のように、1人が一定時間とどまったら作動させたいときに使います。離れたときに進み具合が少しずつ戻るか、すぐ0になるかを選べます。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 離れたときの、進み具合の扱い
hold_leave_rule<public> := enum:
    # 少しずつ戻る
    Drain
    # すぐ 0 になる
    Reset

# 範囲のメッシュと同じ entity に付ける
hold_to_activate_component<public> := class<final_super>(component):
    # 作動までにとどまる秒数
    @editable
    HoldSeconds<public>:float = 3.0

    @editable
    LeaveRule<public>:hold_leave_rule = hold_leave_rule.Drain

    # 作動してから、次にためられるまでの秒数
    @editable
    RestSeconds<public>:float = 5.0

    TickSeconds:float = 0.1

    ActivatedSignal:event(player) = event(player){}

    var Occupants:[]entity = array{}
    var Holder:?player = false
    var Progress:float = 0.0
    var Subscriptions:[]cancelable = array{}

    # 作動させた人を知らせる
    ActivatedEvent<public>():listenable(player) =
        ActivatedSignal

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array:
                Mesh.EntityEnteredEvent.Subscribe(OnEntered)
                Mesh.EntityExitedEvent.Subscribe(OnExited)

    OnSimulate<override>()<suspends>:void =
        loop:
            Player := HoldUntilFull()
            ActivatedSignal.Signal(Player)
            Sleep(Max(RestSeconds, TickSeconds))

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set Occupants = array{}
        set Holder = false
        set Progress = 0.0
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        if (Other.GetComponent[possessable_component].Agent?, not Occupants.Find[Other]):
            set Occupants += array{Other}

    OnExited(Other:entity):void =
        set Occupants = for (Body : Occupants, Body <> Other):
            Body

    # たまり切るまで待ち、作動させた人を返す
    HoldUntilFull()<suspends>:player =
        Restart(false)
        var LastTime:float = GetSimulationElapsedTime()
        loop:
            Sleep(TickSeconds)
            Now := GetSimulationElapsedTime()
            Step(Now - LastTime)
            set LastTime = Now
            if (Progress >= 1.0, Player := Holder?):
                return Player

    Step(DeltaSeconds:float):void =
        # シーンから消えた体は、退出のイベントが無くても外す
        set Occupants = for (Body : Occupants, Body.IsInScene[]):
            Body
        Change := DeltaSeconds / Max(HoldSeconds, TickSeconds)
        if (Player := GetFirstPlayer[]):
            # 別の人に替わったら最初から
            if (not Holder? = Player):
                Restart(option{Player})
            set Progress += Change
        else:
            case (LeaveRule):
                hold_leave_rule.Drain => set Progress = Max(0.0, Progress - Change)
                hold_leave_rule.Reset => set Progress = 0.0

    Restart(NextHolder:?player):void =
        set Holder = NextHolder
        set Progress = 0.0

    # 中にいる人のうち、先に入った人。誰もいなければ失敗する
    GetFirstPlayer()<transacts><decides>:player =
        Standing := for (Body : Occupants, Player := GetStandingPlayer[Body]):
            Player
        Standing[0]

    # 倒れている人と、復帰する前の古い体では失敗する
    GetStandingPlayer(Body:entity)<transacts><decides>:player =
        Agent := Body.GetComponent[possessable_component].Agent?
        Player := player[Agent]
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Character.GetEntity[] = Body
        Player
```

## 全体の流れ
1. 範囲のメッシュの入退場で、中にいる体（キャラクターのentity）を`Occupants`に覚えます。
2. 0.1秒ごとに`Step`が動き、先に入った人の分だけ進み具合を足します。誰もいなければ`LeaveRule`のとおりに減らします。
3. たまり切ったら`HoldUntilFull`がその人を返し、`ActivatedEvent`で知らせます。
4. `RestSeconds`だけ休んで、また0からため始めます。

[範囲に居続けたチームが陣地を取る](CaptureZone.md)はチームの取り合いで、2チームがいると占領が止まり、取った後は持ち主が残ります。こちらは1人で作動させる物です。取り合う相手も持ち主も無く、作動したことを1回知らせて終わります。

## 解説
### 「たまる → 知らせる → 休む」を上から書く
```verse
        loop:
            Player := HoldUntilFull()
            ActivatedSignal.Signal(Player)
            Sleep(Max(RestSeconds, TickSeconds))
```
`HoldUntilFull`は、たまり切るまで戻らない`<suspends>`の関数です。戻り値が作動させた人なので、次の行でそのまま知らせに使えます。「ためている途中か」「休み中か」というフラグを変数で持たなくても、今どの段階かは実行中の行が表します。

休みの間は`Step`が動かないので、立ち続けていても進みません。入退場は`Subscribe`で受けているため、休みの間に出入りした人も正しく覚えています。

### 離れたときの扱いは、enumで選ぶ
```verse
            case (LeaveRule):
                hold_leave_rule.Drain => set Progress = Max(0.0, Progress - Change)
                hold_leave_rule.Reset => set Progress = 0.0
```
「戻すか」「0にするか」を`logic`で2つ持つと、両方`true`の組み合わせが作れてしまいます。`enum`なら選べるのはいつも1つです。全部の値を書いているので`_`は要らず、後で値を足して書き忘れるとコンパイルで止まります（[case](../../verse-language/case.md)）。

`Drain`は、たまるときと同じ速さで戻します。`Max(0.0, …)`は、0より下がらないようにするためです。

### 進み具合は1つ、ためている人も1人
```verse
            if (not Holder? = Player):
                Restart(option{Player})
            set Progress += Change
```
後から別の人が入っても、先に入った人がいる間は、たまる速さは変わりません。先の人が離れて別の人の番になったら、0から始めます。`Drain`で戻っている途中に同じ人が帰ってきたときは、続きからです。

最初からにするのは人が替わったときだけ、足すのは毎回です。1つの条件にまとめると、足す処理まで替わったときだけになるので、`if`の外に置いています。

### 先頭の1人を、失敗する関数で返す
```verse
        Standing := for (Body : Occupants, Player := GetStandingPlayer[Body]):
            Player
        Standing[0]
```
`Occupants`は入った順に並んでいます。倒れた人や古い体を条件で飛ばすと、残りの先頭が「先に入った人」です。誰もいなければ`Standing[0]`が失敗して、関数ごと失敗します。呼ぶ側は`if` / `else`で「いる」と「いない」に分けるだけで済みます。

### 倒された人は、離れたのと同じに扱う
```verse
        Character.IsActive[]
        Character.GetEntity[] = Body
        Player
```
倒れている間は`IsActive[]`が失敗し、復帰した後は体が別のentityになるので、どちらも「中にいない」になります。範囲の中で倒されて遠くで復帰した人の分が、たまり続けることはありません（[人に物をくっつける](../02_SceneGraphDesign/PlayerEntity.md)）。抜けた人の体は、`Step`の最初の`IsInScene[]`で外れます。

### たった時間を足す
```verse
            Now := GetSimulationElapsedTime()
            Step(Now - LastTime)
```
`Sleep(0.1)`は、0.1秒が過ぎた後の更新で戻ります。決まった量を毎回足すとその分だけ遅れるので、前に調べた時刻との差を足しています。`HoldSeconds`が0でも割り算が壊れないように、`Step`では`Max(HoldSeconds, TickSeconds)`で割ります。

## 置き方
1. entityを作り、範囲にするメッシュ（コリジョンのプロファイルが重なりを通すもの）を付けます。
2. 同じentityに`hold_to_activate_component`を付けます。
3. `HoldSeconds`と`RestSeconds`を入れ、`LeaveRule`を選びます。
4. 作動したときの動きは、別のcomponentで`ActivatedEvent`をサブスクライブして作ります。

## 「こうしたい」のとき
### 作動したら壁を消したい
```verse
# 壁の entity に付ける。壁は、範囲の entity の直接の子に置く
hold_wall_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Switch := Entity.GetParent[].GetComponent[hold_to_activate_component]):
            set Subscriptions = array{Switch.ActivatedEvent().Subscribe(OnActivated)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnActivated(Player:player):void =
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Mesh.Visible = false
            set Mesh.Collidable = false
            set Mesh.Queryable = false
```
壁を何枚置いても、範囲の側のコードはそのままです。

### 1回だけ作動させたい
```verse
# OnSimulate を差し替える
    OnSimulate<override>()<suspends>:void =
        ActivatedSignal.Signal(HoldUntilFull())
```
`loop`が無いので、1回知らせたら終わります。

### ためている人に進み具合を見せたい
[進み具合をバーで出す](ProgressBarHud.md)の`progress_bar_hud_component`から見本の`OnSimulate`を消して、同じentityに付けます。`Restart`を差し替え、`Step`の最後で`ShowProgress()`を呼びます。

```verse
    # 前の人のバーを空にしてから、次の人に替える
    Restart(NextHolder:?player):void =
        set Progress = 0.0
        ShowProgress()
        set Holder = NextHolder

    ShowProgress():void =
        if (Bar := Entity.GetComponent[progress_bar_hud_component], Player := Holder?):
            Bar.SetProgress(Player, Progress)
```
`Restart`で先に0を描くのは、人が替わったときに、前の人の画面へ途中のバーを残さないためです。

### 2人以上で乗らせたい
同時に乗る場所を分けるなら、[全部の床に同時に乗ると開く扉](PressurePlates.md)の形が合っています。

## 気をつけること
- 開始した時点で範囲の中にいる人には、入場イベントが来ません。スポーン地点は範囲の外に置いてください（[範囲検知（Volume / ゾーン）の設計](../02_SceneGraphDesign/VolumeZoneDesign.md)）。
- 休みが終わったときにまだ立っていると、そのまま次の分がたまり始めます。
- ラウンドが変わったら進み具合を最初に戻したい場合は、`SubscribeRoundEnded`のハンドラで`Restart(false)`を呼びます（[プレイヤーの参加と、ラウンドの開始・終了の処理](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)）。

## 関連
- [範囲に居続けたチームが陣地を取る](CaptureZone.md)
- [範囲検知の設計](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [進み具合をバーで出す](ProgressBarHud.md)
