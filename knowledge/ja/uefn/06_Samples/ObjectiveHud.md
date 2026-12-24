# 今やることを1行で出し、終わったら次へ進む

> 要約: 「鍵を見つける」「扉を開ける」のような目標を、全員の画面に1つずつ順番に出したいときに使います。目標は配列で並べます。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

DefaultObjectiveText<localizes>:message = "鍵を見つける"

# 目標 1 つぶんの設定
objective_step := class<concrete>:
    @editable
    Text:message = DefaultObjectiveText

    # 鳴ったら達成にする
    @editable
    DoneTrigger:trigger_device = trigger_device{}

# 1 人ぶんの画面
objective_view := class:
    Label:text_block
    Root:canvas

# トリガーごとに「何番の目標か」を覚える
objective_listener := class:
    Owner:objective_hud_device
    Index:int

    OnTriggered(MaybeAgent:?agent):void =
        Owner.Complete(Index)

# 今の目標を 1 行で出し、達成したら次へ進む。進みは全員で 1 つ
objective_hud_device := class(creative_device):

    @editable
    Objectives:[]objective_step = array{}

    # 「達成！」を見せておく秒数
    @editable
    DoneSeconds:float = 1.5

    ScreenLeft:float = 40.0
    ScreenTop:float = 220.0

    HeaderText<localizes>:message = "目標"
    DoneText<localizes>:message = "達成！"

    CompletedSignal:event() = event(){}

    # 今出している文。出す物が無ければ空
    var CurrentText:?message = false
    var Completed:[int]logic = map{}
    var Views:[player]objective_view = map{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            GetPlayspace().PlayerAddedEvent().Subscribe(OnPlayerAdded)
            GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)
        for (Index -> Objective : Objectives):
            Listener := objective_listener{Owner := Self, Index := Index}
            set Subscriptions += array{Objective.DoneTrigger.TriggeredEvent.Subscribe(Listener.OnTriggered)}
        for (Index -> Objective : Objectives):
            ShowAll(Objective.Text)
            WaitUntilCompleted(Index)
            ShowAll(DoneText)
            Sleep(DoneSeconds)
        CloseAll()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        CloseAll()
        set Completed = map{}

    # 達成を記録してから、待っている流れを起こす
    Complete<public>(Index:int):void =
        if (set Completed[Index] = true) {}
        CompletedSignal.Signal()

    # 先に達成していた目標なら、待たずに戻る
    WaitUntilCompleted(Index:int)<suspends>:void =
        loop:
            if (Completed[Index]?):
                break
            CompletedSignal.Await()

    ShowAll(Text:message):void =
        set CurrentText = option{Text}
        for (Player : GetPlayspace().GetPlayers()):
            Show(Player, Text)

    # 画面がまだ無い人には作ってから、文を替える
    Show(Player:player, Text:message):void =
        if (not Views[Player], PlayerUI := GetPlayerUI[Player]):
            NewView := MakeView()
            PlayerUI.AddWidget(NewView.Root)
            if (set Views[Player] = NewView) {}
        if (View := Views[Player]):
            View.Label.SetText(Text)

    CloseAll():void =
        set CurrentText = false
        for (Player -> View : Views, PlayerUI := GetPlayerUI[Player]):
            PlayerUI.RemoveWidget(View.Root)
        set Views = map{}

    # 途中から入った人にも、今の文を出す
    OnPlayerAdded(Player:player):void =
        if (Text := CurrentText?):
            Show(Player, Text)

    OnPlayerRemoved(Player:player):void =
        # まだいる人に届いた場合は、片付けない
        if (GetPlayspace().GetPlayers().Find[Player]):
            return
        var Kept:[player]objective_view = map{}
        for (Key -> Value : Views, Key <> Player):
            if (set Kept[Key] = Value) {}
        set Views = Kept

    # 画面の左に、見出しと目標を横に並べる
    MakeView():objective_view =
        Label := text_block:
            DefaultTextColor := NamedColors.White
            DefaultTextSize := 28.0
        Root := canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.0, Y := 0.0}, Maximum := vector2{X := 0.0, Y := 0.0}}
                    Offsets := margin{Left := ScreenLeft, Top := ScreenTop}
                    SizeToContent := true
                    Widget := overlay:
                        Slots := array:
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.6}
                            overlay_slot:
                                Padding := margin{Left := 20.0, Top := 10.0, Right := 20.0, Bottom := 10.0}
                                Widget := stack_box:
                                    Orientation := orientation.Horizontal
                                    Slots := array:
                                        stack_box_slot:
                                            HorizontalAlignment := horizontal_alignment.Left
                                            VerticalAlignment := vertical_alignment.Center
                                            Padding := margin{Right := 16.0}
                                            Widget := text_block:
                                                DefaultText := HeaderText
                                                DefaultTextColor := NamedColors.Gold
                                                DefaultTextSize := 22.0
                                        stack_box_slot:
                                            HorizontalAlignment := horizontal_alignment.Left
                                            VerticalAlignment := vertical_alignment.Center
                                            Widget := Label
        objective_view{Label := Label, Root := Root}
```

## 全体の流れ
1. 参加と退出、全部の目標のトリガーをサブスクライブします。
2. `Objectives`の先頭から、文を全員に出し、その目標が達成されるまで待ちます。
3. トリガーが鳴ると`Complete`が達成を記録し、待っている流れを起こします。
4. 「達成！」を`DoneSeconds`だけ見せて、次の目標へ進みます。
5. 全部終わったら、画面を片付けます。

進みは`OnBegin`の`for`が1本で持っています。「今は何番目か」を変数にしていないので、番号の進め忘れがありません。目標を増やすときは、配列に足すだけです。

一度見せれば終わりの知らせには、[ToastQueue](ToastQueue.md)を使ってください。このサンプルは、終わるまで出し続ける文のためのものです。

## 解説
### 目標は、文とトリガーの組にする
```verse
objective_step := class<concrete>:
    @editable
    Text:message = DefaultObjectiveText

    # 鳴ったら達成にする
    @editable
    DoneTrigger:trigger_device = trigger_device{}
```
「何を出すか」と「何で終わるか」は必ず組になるので、1つの`class<concrete>`にして配列で並べます。文は`message`なので、`SetText`にそのまま渡せます（[LocalizedMessages](../01_VerseLanguage/LocalizedMessages.md)）。

鍵を取る、扉が開く、敵を倒し切るなど、終わり方は目標ごとに違います。どれも最後にトリガーを鳴らす形にそろえると、こちら側のコードは1つで済みます。

### 達成は、記録してから知らせる
```verse
    Complete<public>(Index:int):void =
        if (set Completed[Index] = true) {}
        CompletedSignal.Signal()
```
`DoneTrigger.TriggeredEvent.Await()`を順番に待つだけだと、「達成！」を見せている間に次のトリガーが鳴ったとき、誰も待っていないので失われます。目標は二度と終わりません（[EventAndTaskSemantics](../01_VerseLanguage/EventAndTaskSemantics.md)）。

そこで、全部のトリガーを最初からサブスクライブして、鳴ったことを`Completed`に残します。イベントは「何か変わった」と起こすためだけに使います。

### 待つ側は、記録を見てから待つ
```verse
        loop:
            if (Completed[Index]?):
                break
            CompletedSignal.Await()
```
先に記録を見るので、もう達成していた目標は待たずに終わります。別の目標のトリガーで起こされたときは、自分の番号がまだなので、もう一度待ちます。

`Completed[Index]?`は、記録が無いときも値が`false`のときも失敗します。`Completed[Index]`だけだと、キーがあるかどうかしか見ません（[map](../../verse-language/map.md)）。

### どのトリガーが鳴ったかは、受ける側が覚える
```verse
objective_listener := class:
    Owner:objective_hud_device
    Index:int
```
`TriggeredEvent`が渡すのは、鳴らした人（`?agent`）だけです。番号を持つobjectを目標の数だけ作り、そのメソッドをサブスクライブすると、どの目標のことか分かります。[VoteSelect](VoteSelect.md)のボタンと同じ形です。

進みは全員で1つなので、誰が鳴らしたかは見ていません。仕掛けから鳴らして`agent`が空の場合も、同じように達成になります。

### 今の文を1つ持ち、途中参加の人にも出す
```verse
    OnPlayerAdded(Player:player):void =
        if (Text := CurrentText?):
            Show(Player, Text)
```
`ShowAll`は、全員に出す前に`CurrentText`へ文を残します。途中から入った人は、それを見て同じ文を出します。「達成！」の間に入った人には「達成！」が出て、次の目標からはほかの人と一緒に替わります。

全部終わった後は`CurrentText`が空なので、後から入った人には何も出ません。「終わったか」の印を別に持つ必要はありません。

### 画面が無ければ作り、あれば文だけ替える
```verse
        if (not Views[Player], PlayerUI := GetPlayerUI[Player]):
            NewView := MakeView()
            PlayerUI.AddWidget(NewView.Root)
            if (set Views[Player] = NewView) {}
        if (View := Views[Player]):
            View.Label.SetText(Text)
```
1つ目の`if`は「まだ無くて、画面が取れる」ときだけ作ります。2つ目は、今作った人にも前からある人にも同じように文を入れます。`else`でつなぐと、作った人に文を入れる行が別に要ります。

参加した直後に`GetPlayerUI`が失敗した人は、次に文が替わるときにもう一度ここを通り、そのとき画面ができます。

キーは`player`です。復帰して体が替わっても、同じキーで引けます。

### 終了時は、記録も空にする
`OnEnd`ではサブスクライブを解除し、画面を外して、`Completed`を空にします。ゲームが終わって始め直されると、仕掛けの`OnBegin`がもう一度走ることがあります（[EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)の9-4）。前の記録が残っていると、終わった目標が飛ばされてしまいます。

## 置き方
1. レベルに`objective_hud_device`を置きます。
2. 目標の数だけトリガーを置き、達成したときに鳴るように仕掛けをつなぎます。
3. `Objectives`に、出したい順番で文とトリガーを足します。
4. `DoneSeconds`に「達成！」を見せる秒数を入れます。

## 「こうしたい」のとき
### 3回鳴ったら達成にしたい
```verse
# objective_step に足す
    @editable
    RequiredCount:int = 1
```
```verse
# objective_listener を差し替える
objective_listener := class:
    Owner:objective_hud_device
    Index:int
    RequiredCount:int
    var Count:int = 0

    OnTriggered(MaybeAgent:?agent):void =
        set Count += 1
        if (Count >= RequiredCount):
            Owner.Complete(Index)
```
`OnBegin`で`objective_listener`を作る所に、`RequiredCount := Objective.RequiredCount`を足します。必要な数を超えて鳴っても、同じ記録を書き直すだけです。

### 順番が来る前の達成は数えたくない
```verse
# OnBegin の ShowAll(Objective.Text) の前に置く
            if (set Completed[Index] = false) {}
```
目標を出す直前に記録を消すので、出した後に鳴った分だけが達成になります。一度しか鳴らない仕掛けで使うと、先に鳴らしてしまったときに進めなくなります。何度でも鳴らせる仕掛けで使ってください。

### 全部終わったら扉を開けたい
```verse
# Objectives の下に足す
    @editable
    FinishTrigger:trigger_device = trigger_device{}
```
```verse
# OnBegin の最後、CloseAll() の後に置く
        FinishTrigger.Trigger()
```
扉などの仕掛けは、`FinishTrigger`につなぎます。

## 気をつけること
- `DoneTrigger`を入れ忘れた目標は達成にならず、そこから先へ進みません。
- 文は折り返さずに1行で出します。長い文は枠がそのまま横に伸びるので、短くまとめてください。翻訳すると長くなる言語もあります。
- 画面の左上を使います。ほかのHUDと重なる場合は、`ScreenLeft`と`ScreenTop`を変えてください（[WidgetLayeringAndVisibility](../03_UI_Presentation/WidgetLayeringAndVisibility.md)）。
- 進みは全員で1つです。人ごとに違う目標を進める場合は、このサンプルではなく、`player`をキーにして進みを持つ形にします。

## 関連
- [通知を1件ずつ順番に出す](ToastQueue.md)
- [スイッチを正しい順番で押すと開く扉](SwitchSequence.md)
- [画面の文字の翻訳](../03_UI_Presentation/UITextLocalization.md)
