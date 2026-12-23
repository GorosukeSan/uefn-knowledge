# 通知を1件ずつ順番に出す

> 要約: 通知が同時に来ると重なって読めない、というときに使います。来た順にためて、1件ずつ一定の時間だけ出します。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 1 人分の順番待ち
toast_queue_state := class:
    CloseEvent:event() = event(){}
    var Pending:[]message = array{}
    var Running:logic = false

# 通知を 1 件ずつ、順番に画面へ出す
toast_queue_component<public> := class<final_super>(component):

    @editable
    ShowSeconds<public>:float = 2.5

    # たまりすぎたら、古いものから捨てる
    @editable
    MaxPending<public>:int = 5

    GapSeconds:float = 0.3
    ScreenMargin:float = 180.0

    WelcomeText<localizes>:message = "ようこそ"
    GoalText<localizes>:message = "旗を 3 本集めてください"

    var States:[player]toast_queue_state = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array:
                Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)
                Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)
            for (Player : Playspace.GetPlayers()):
                OnPlayerAdded(Player)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        for (State : States):
            State.CloseEvent.Signal()
        set States = map{}
        (super:)OnEndSimulation()

    # 通知を列の後ろに足す
    Push<public>(Player:player, Text:message):void =
        if (Player.IsActive[], State := GetState[Player]):
            set State.Pending += array{Text}
            Extra := State.Pending.Length - MaxPending
            if (Extra > 0, Kept := State.Pending.Slice[Extra]):
                set State.Pending = Kept
            if (not State.Running?):
                set State.Running = true
                spawn{Drain(Player, State)}

    OnPlayerAdded(Player:player):void =
        # 同じ人の参加が 2 回届いても、1 回だけ出す
        if (not States[Player]):
            Push(Player, WelcomeText)
            Push(Player, GoalText)

    OnPlayerRemoved(Player:player):void =
        if (State := States[Player]):
            State.CloseEvent.Signal()
        var NewStates:[player]toast_queue_state = map{}
        for (Key -> Value : States, Key <> Player):
            if (set NewStates[Key] = Value) {}
        set States = NewStates

    GetState(Player:player)<decides><transacts>:toast_queue_state =
        if (not States[Player]):
            set States[Player] = toast_queue_state{}
        States[Player]

    Drain(Player:player, State:toast_queue_state)<suspends>:void =
        defer:
            set State.Running = false
        ShowPending(Player, State)

    # 列が空になるか、終わりの合図が来るまで出す
    ShowPending(Player:player, State:toast_queue_state)<suspends>:void =
        race:
            State.CloseEvent.Await()
            loop:
                if (Text := State.Pending[0], Rest := State.Pending.Slice[1]):
                    set State.Pending = Rest
                    ShowOne(Player, Text)
                    Sleep(GapSeconds)
                else:
                    break

    ShowOne(Player:player, Text:message)<suspends>:void =
        if (PlayerUI := GetPlayerUI[Player]):
            Root := MakeToast(Text)
            PlayerUI.AddWidget(Root)
            # 途中で止められても、画面に残さない
            defer:
                PlayerUI.RemoveWidget(Root)
            Sleep(ShowSeconds)

    MakeToast(Text:message):canvas =
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.5, Y := 0.0}, Maximum := vector2{X := 0.5, Y := 0.0}}
                    Alignment := vector2{X := 0.5, Y := 0.0}
                    Offsets := margin{Top := ScreenMargin}
                    SizeToContent := true
                    Widget := overlay:
                        Slots := array:
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.7}
                            overlay_slot:
                                Padding := margin{Left := 32.0, Top := 12.0, Right := 32.0, Bottom := 12.0}
                                Widget := text_block:
                                    DefaultText := Text
                                    DefaultTextColor := NamedColors.White
                                    DefaultTextSize := 28.0
```

## 全体の流れ
1. 参加した人の分を受けると、`Push`が本人の列に通知を足します。
2. 表示する処理が動いていなければ、`Drain`を1つだけ`spawn`します。
3. `Drain`が呼ぶ`ShowPending`は、先頭を取り出して出し、列が空になったら終わります。
4. 抜けた人の分は`CloseEvent`で止めて、mapから外します。

呼ぶ側は「足す」だけ、出す順番と間隔は`Drain`だけが知っています。何か所から呼んでも、表示するタスクは1人につき1本なので重なりません。

## 解説
### 列は、人ごとのclassに持たせる
```verse
# 断片
toast_queue_state := class:
    CloseEvent:event() = event(){}
    var Pending:[]message = array{}
    var Running:logic = false
```
`Push`と`Drain`は別のタイミングで同じ列を読み書きします。classは参照なので、`Drain`が持つ`State`に、後から`Push`した分がそのまま見えます。値としてコピーされる形にすると、走っているタスクに追加が届きません（[class](../../verse-language/class.md)）。

列、実行中の印、停止の合図は寿命が同じなので、1つにまとめています。

### 「無ければ作る」は、decidesの関数にまとめる
```verse
# 断片
    GetState(Player:player)<decides><transacts>:toast_queue_state =
        if (not States[Player]):
            set States[Player] = toast_queue_state{}
        States[Player]
```
`Push`側の`Player.IsActive[], State := GetState[Player]`は、退出した人の状態を作らないための並びです。`IsActive[]`が失敗すれば`GetState`は呼ばれません。`set`があるので`<transacts>`が必要で、呼んだ条件が失敗すれば作った分も戻ります（[decides](../../verse-language/decides.md)）。

### 印を立ててから、spawnする
```verse
# 断片
            if (not State.Running?):
                set State.Running = true
                spawn{Drain(Player, State)}
```
`spawn`したタスクは、その場で最初の待ちまで進みます。今の`Drain`はふつう一度は待ちますが、`MaxPending`が0だと待たずに終わります。そのとき、印を後で立てる順では、`defer`が下ろした後に印が立ちます。すると、その人の通知は二度と始まりません。先に立てておけば、中身に左右されません。下ろすのは`Drain`の`defer`なので、空になって終わっても、止められても同じです（[spawn](../../verse-language/spawn.md)）。

### 上限は、古い方から捨てる
```verse
# 断片
            Extra := State.Pending.Length - MaxPending
            if (Extra > 0, Kept := State.Pending.Slice[Extra]):
                set State.Pending = Kept
```
足してから超えた分を切るので、残るのは新しい通知です。`Slice[]`は失敗する可能性があるので、超えているかの確認と同じ条件に並べます。今出ている通知は列から外れた後なので、捨てる対象になりません。

### 取り出してから出し、空ならループを抜ける
```verse
# 断片
                if (Text := State.Pending[0], Rest := State.Pending.Slice[1]):
                    set State.Pending = Rest
                    ShowOne(Player, Text)
                    Sleep(GapSeconds)
                else:
                    break
```
先頭が取れることが「まだある」の判定です。待つ処理は条件に書けないので、条件で取り出して、本体で出します。待っている間に`Push`が来ても、次の回でその列を読み直します。

### 途中で止めても、窓を残さない
`ShowPending`は`State.CloseEvent.Await()`と表示のループを`race`にしています。退出や終了の合図が先に来ると、`Sleep`の途中でもループが取り消され、`ShowOne`の`defer`が部品を外します（[race](../../verse-language/race.md)、[defer](../../verse-language/defer.md)）。

`race`を`Drain`と分けているのは、Verse VMを使わないセッションでは、`defer`と同じ関数の`race`で待っている間に止められると、その`defer`が実行されないためです（[DeferCleanup](../01_VerseLanguage/DeferCleanup.md)の4）。

mapから`State`を消しても、走っているタスクは自分の`State`を持ち続けます。そのため、消す前に`Signal`が要ります。

### 参加の2重通知は、状態の有無で止める
```verse
# 断片
        if (not States[Player]):
            Push(Player, WelcomeText)
            Push(Player, GoalText)
```
参加の知らせは、同じ人の分が2回届いた例があります（[効果指定子と no_rollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)）。最初の`Push`で状態ができるので、2回目は通りません。`Push`は条件ではなく本体に置きます。指定子の無い関数は、失敗コンテキストでは呼べないからです（V3512、[failure](../../verse-language/failure.md)）。

## 置き方
1. entityを作り、`toast_queue_component`を付けます。
2. `ShowSeconds`に1件を出す秒数、`MaxPending`に待たせる上限を入れます。
3. 出したい所から`Push(Player, 文)`を呼びます。

## 「こうしたい」のとき
### ほかのcomponentから通知を出したい
```verse
# 断片: 同じ entity の別の component から呼ぶ
    ItemText<localizes>:message = "アイテムを手に入れました"

    NotifyPickup(Player:player):void =
        if (Toasts := Entity.GetComponent[toast_queue_component]):
            Toasts.Push(Player, ItemText)
```
別のentityに置いた場合は、その取り方に変えてください。

### たまっている通知を捨てたい
```verse
# 断片: class に足す。今出ているものは最後まで出る
    Clear<public>(Player:player):void =
        if (State := States[Player]):
            set State.Pending = array{}
```
ラウンドが変わるときなど、古い通知が不要になる場面で呼びます。

## 気をつけること
渡すのは`message`型です。文は`<localizes>`で宣言してください（[画面の文字の翻訳](../03_UI_Presentation/UITextLocalization.md)）。

大事な通知が古いものとして捨てられると困る場合は、別の列か別の表示に分けてください。

見本は、参加した人に2件の通知を出します。実際に使うときは`OnPlayerAdded`の中身を変えてください。

## 関連
- [購読の後始末](../01_VerseLanguage/SubscriptionLifecycle.md)
- [得点の表示](ScoreHud.md)
