# ○×クイズの床で正解した人を決める

> 要約: 問題を画面に出し、時間切れのときに○と×のどちらの床に乗っているかで正解を決めたいときに使います。問題は配列で増やせます。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

quiz_answer<public> := enum{Circle, Cross}

DefaultQuestionText<localizes>:message = "1 時間は 60 分である"

# 1 問ぶんの設定
quiz_question := class<concrete>:
    @editable
    Text:message = DefaultQuestionText

    @editable
    Answer:quiz_answer = quiz_answer.Circle

# 1 人ぶんの画面
quiz_panel := class:
    Question:text_block
    Status:text_block
    Root:canvas

# ○の床と×の床の entity に 1 つずつ付ける
quiz_side_component<public> := class<final_super>(component):
    @editable
    Answer<public>:quiz_answer = quiz_answer.Circle

    # 床の中心から端までの長さ（cm）
    @editable
    HalfForward<public>:float = 400.0

    @editable
    HalfLeft<public>:float = 400.0

    # 床の高さから上下にこの長さ（cm）までを、乗っているとみなす
    @editable
    HeightMargin<public>:float = 300.0

    # 位置が床の範囲にあるときだけ成功する
    Contains<public>(Position:vector3)<transacts><decides>:void =
        Area := Entity.GetGlobalTransform()
        # 床から見た位置に直す。床を回して置いても使える
        Offset := (Position - Area.Translation) * Area.Rotation.Invert()
        Abs(Offset.Forward) <= HalfForward
        Abs(Offset.Left) <= HalfLeft
        Abs(Offset.Up) <= HeightMargin

# 2 枚の床の親 entity に付ける。出題、判定、表示を進める
quiz_floor_component<public> := class<final_super>(component):
    @editable
    Questions:[]quiz_question = array{}

    # 始まってから 1 問目を出すまでの秒数
    @editable
    StartDelaySeconds:float = 10.0

    @editable
    AnswerSeconds:int = 10

    # 正解かどうかを見せておく秒数
    @editable
    RevealSeconds:float = 4.0

    PanelWidth:float = 1000.0
    PanelHeight:float = 190.0
    ScreenMargin:float = 120.0

    TimeText<localizes>(Seconds:int):message = "あと {Seconds} 秒"
    CorrectText<localizes>:message = "正解！"
    WrongText<localizes>:message = "不正解"
    NoChoiceText<localizes>:message = "どちらの床にも乗っていません"
    FinishText<localizes>:message = "クイズ終了"
    ResultText<localizes>(Correct:int, Total:int):message = "{Total} 問中 {Correct} 問正解"

    # 出題中の問題文。出題していない間は空
    var CurrentText:?message = false
    var CorrectCounts:[player]int = map{}
    var Panels:[player]quiz_panel = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array:
                Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)
                Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnSimulate<override>()<suspends>:void =
        Sleep(StartDelaySeconds)
        for (Question : Questions):
            Ask(Question)
        ShowResults()
        Sleep(RevealSeconds)
        ClosePanels()

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        ClosePanels()
        set CurrentText = false
        set CorrectCounts = map{}
        (super:)OnEndSimulation()

    GetCorrectCount<public>(Player:player)<transacts>:int =
        CorrectCounts[Player] or 0

    # 1 問ぶんの流れ
    Ask(Question:quiz_question)<suspends>:void =
        set CurrentText = option{Question.Text}
        for (Player : GetPlayers()):
            ShowQuestion(Player, Question.Text)
        CountDown()
        Judge(Question.Answer)
        Sleep(RevealSeconds)

    CountDown()<suspends>:void =
        var Remaining:int = AnswerSeconds
        loop:
            if (Remaining <= 0):
                break
            for (Player : GetPlayers()):
                ShowStatus(Player, TimeText(Remaining), NamedColors.White)
            Sleep(1.0)
            set Remaining -= 1

    # 時間切れの瞬間に 1 回だけ調べる
    Judge(Answer:quiz_answer):void =
        for (Player : GetPlayers()):
            if (Choice := GetChoice[Player]):
                if (Choice = Answer):
                    if (set CorrectCounts[Player] = GetCorrectCount(Player) + 1) {}
                    ShowStatus(Player, CorrectText, NamedColors.Lime)
                else:
                    ShowStatus(Player, WrongText, NamedColors.Tomato)
            else:
                ShowStatus(Player, NoChoiceText, NamedColors.Silver)

    # 今乗っている床の答えを返す。どちらにも乗っていなければ失敗する
    GetChoice(Player:player)<transacts><decides>:quiz_answer =
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Position := Character.GetEntity[].GetGlobalTransform().Translation
        Choices := for (Side : Entity.FindDescendantComponents(quiz_side_component), Side.Contains[Position]):
            Side.Answer
        Choices.Length = 1
        Choices[0]

    ShowResults():void =
        set CurrentText = false
        for (Player : GetPlayers()):
            ShowQuestion(Player, FinishText)
            ShowStatus(Player, ResultText(GetCorrectCount(Player), Questions.Length), NamedColors.Gold)

    # 画面がまだ無い人には作ってから、問題文を替える
    ShowQuestion(Player:player, Text:message):void =
        if (not Panels[Player], PlayerUI := GetPlayerUI[Player]):
            NewPanel := MakePanel()
            PlayerUI.AddWidget(NewPanel.Root)
            if (set Panels[Player] = NewPanel) {}
        if (Panel := Panels[Player]):
            Panel.Question.SetText(Text)

    ShowStatus(Player:player, Text:message, TextColor:color):void =
        if (Panel := Panels[Player]):
            Panel.Status.SetTextColor(TextColor)
            Panel.Status.SetText(Text)

    ClosePanels():void =
        for (Player -> Panel : Panels, PlayerUI := GetPlayerUI[Player]):
            PlayerUI.RemoveWidget(Panel.Root)
        set Panels = map{}

    GetPlayers()<transacts>:[]player =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            Playspace.GetPlayers()
        else:
            array{}

    # 途中から入った人にも、出題中の問題を出す
    OnPlayerAdded(Player:player):void =
        if (Text := CurrentText?):
            ShowQuestion(Player, Text)

    OnPlayerRemoved(Player:player):void =
        # まだいる人に届いた場合は、片付けない
        if (Entity.GetPlayspaceForEntity[].GetPlayers().Find[Player]):
            return
        var KeptPanels:[player]quiz_panel = map{}
        for (Key -> Value : Panels, Key <> Player):
            if (set KeptPanels[Key] = Value) {}
        set Panels = KeptPanels
        var KeptCounts:[player]int = map{}
        for (Key -> Value : CorrectCounts, Key <> Player):
            if (set KeptCounts[Key] = Value) {}
        set CorrectCounts = KeptCounts

    # 画面の上の中央。1 行目が問題、2 行目が残り秒数か結果
    MakePanel():quiz_panel =
        Question := text_block:
            DefaultTextColor := NamedColors.White
            DefaultTextSize := 34.0
            DefaultJustification := text_justification.Center
            AutoWrap := true
        Status := text_block:
            DefaultTextColor := NamedColors.White
            DefaultTextSize := 28.0
            DefaultJustification := text_justification.Center
        Root := canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.5, Y := 0.0}, Maximum := vector2{X := 0.5, Y := 0.0}}
                    Alignment := vector2{X := 0.5, Y := 0.0}
                    Offsets := margin{Top := ScreenMargin, Right := PanelWidth, Bottom := PanelHeight}
                    SizeToContent := false
                    Widget := overlay:
                        Slots := array:
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.7}
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Padding := margin{Left := 32.0, Top := 16.0, Right := 32.0, Bottom := 16.0}
                                Widget := stack_box:
                                    Orientation := orientation.Vertical
                                    Slots := array:
                                        stack_box_slot:
                                            HorizontalAlignment := horizontal_alignment.Fill
                                            VerticalAlignment := vertical_alignment.Center
                                            Distribution := option{1.0}
                                            Widget := Question
                                        stack_box_slot:
                                            HorizontalAlignment := horizontal_alignment.Fill
                                            Widget := Status
        quiz_panel{Question := Question, Status := Status, Root := Root}
```

## 全体の流れ
1. `StartDelaySeconds`だけ待ち、`Questions`の先頭から1問ずつ`Ask`に渡します。
2. `Ask`は問題文を全員に出し、`CountDown`で残り秒数を数えます。
3. 数え終わったら`Judge`が全員の位置を1回だけ調べ、正解なら数を足して、結果を本人の画面に出します。
4. 全問終わると正解数を出し、`RevealSeconds`の後に画面を片付けます。

床は「自分の範囲にこの位置が入っているか」だけを答え、問題も正解も知りません。出題する側は床の大きさを知りません。床の形を変えても、クイズの進め方には触らずに済みます。

選ぶのがボタンでよい場合は、[投票でステージやルールを決める](VoteSelect.md)の形が合います。このサンプルは、時間切れまで何度でも移動して迷えるクイズ向けです。

## 解説
### 問題は、文と答えの組を配列にする
```verse
quiz_question := class<concrete>:
    @editable
    Text:message = DefaultQuestionText

    @editable
    Answer:quiz_answer = quiz_answer.Circle
```
文の配列と答えの配列を別々に持つと、片方だけ並べ替えたときにずれます。1つの`class<concrete>`にまとめれば、エディタで1問ずつ足せます。文は`message`なので、そのまま`SetText`に渡せて、翻訳の対象にもなります（[`<localizes>`メッセージの作り方と制約](../01_VerseLanguage/LocalizedMessages.md)）。

答えは`logic`ではなく`enum`にしています。エディタに`Circle`と`Cross`で出るので、`true`がどちらの床かを覚えておく必要がありません。

### 乗り降りは覚えず、時間切れに1回だけ調べる
```verse
        CountDown()
        Judge(Question.Answer)
        Sleep(RevealSeconds)
```
答えが決まるのは時間切れの瞬間だけです。入退場のイベントで「今どちらにいるか」を覚え続ける方法だと、最初から床の上にいた人や、乗ったまま倒れた人の扱いが別に要ります（[範囲検知（Volume / ゾーン）の設計](../02_SceneGraphDesign/VolumeZoneDesign.md)の9）。必要なときに位置を見れば、覚えておくものがありません。

`Judge`は待たない関数なので、全員を同じ瞬間の位置で判定できます。

### 床から見た位置に直してから比べる
```verse
        Offset := (Position - Area.Translation) * Area.Rotation.Invert()
        Abs(Offset.Forward) <= HalfForward
        Abs(Offset.Left) <= HalfLeft
        Abs(Offset.Up) <= HeightMargin
```
床との差を、床の回転の逆で回しています。こうすると、床を斜めに置いても「前後に何cm、左右に何cm」で比べられます（[Invert](../../verse-api/Verse/rotation/README.md)）。

比較の行は、どれか1つでも成り立たなければ関数ごと失敗します。`<decides>`の関数では、条件を縦に並べるだけで「全部そろったら成功」になります。

床のentityとキャラクターの位置は高さがぴったり同じにはならないので、`HeightMargin`で余裕を持たせています。

### 今のキャラクターが取れた人だけ、床を探す
```verse
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Position := Character.GetEntity[].GetGlobalTransform().Translation
        Choices := for (Side : Entity.FindDescendantComponents(quiz_side_component), Side.Contains[Position]):
            Side.Answer
        Choices.Length = 1
        Choices[0]
```
キャラクターは復帰すると別のentityになるので、取っておかずに毎回たどります。`IsActive[]`は、倒れている間の古いキャラクターで判定しないための条件です（[人に物をくっつける](../02_SceneGraphDesign/PlayerEntity.md)）。

`for`の条件に`Contains`を置いているので、乗っていない床は結果の配列に入りません。`FindDescendantComponents`が返す順番は決まっていないため、範囲が重なって2枚とも当てはまったときに先頭を選ぶと、答えが定まりません。そこで`Choices.Length = 1`にして、ちょうど1枚のときだけ成功させています。

### 「乗っていない」と「間違えた」は、ifを分ける
```verse
            if (Choice := GetChoice[Player]):
                if (Choice = Answer):
```
`if (Choice := GetChoice[Player], Choice = Answer)`とまとめると、どちらの床にもいない人まで`else`に入り、「不正解」と出てしまいます。外れた理由で出す文が違うので、ネストしています。

正解数を足す`set`は、その内側の本体に置きます。条件は調べるだけにして、書き換えと表示は決まった後に並べます。

### 途中参加の人には、今の問題文を渡す
```verse
    OnPlayerAdded(Player:player):void =
        if (Text := CurrentText?):
            ShowQuestion(Player, Text)
```
`CurrentText`は`?message`で、出題していない間は空です。「出題中か」のフラグを別に持たなくても、中身があるかどうかで分かります。残り秒数のほうは、次の1秒で`CountDown`が全員分を書くときに入ります。

`ShowQuestion`は、画面が無い人には作ってから文を替えます。参加した直後に`GetPlayerUI`が失敗した人にも、次の問題で画面ができます。

### 問題文の枠は、大きさを決めておく
```verse
                    SizeToContent := false
```
問題の長さで枠が伸び縮みすると、1問ごとに画面が動いて見えます。枠を固定し、問題文は`AutoWrap`で折り返します。折り返す文字を`SetText`で替えるときは、slotの`HorizontalAlignment`を`Fill`にしてください。前の短い文の幅に縛られるのを防げます（[WBPを使わないUI](../03_UI_Presentation/VerseOnlyUI.md)の11）。

### 片付けは、終了と退出の両方で行う
`OnSimulate`の待ちはcomponentと一緒に止まりますが、画面の部品とサブスクライブは残ります。`OnEndSimulation`で`ClosePanels`と`Cancel`を呼び、正解数も空にします（[Subscribeのcancelable管理](../01_VerseLanguage/SubscriptionLifecycle.md)）。途中で抜けた人の分は、`OnPlayerRemoved`が残す人だけでmapを作り直して消します。

## 置き方
1. 親のentityを作り、`quiz_floor_component`を付けます。
2. その下に床のentityを2つ作り、それぞれに床のメッシュと`quiz_side_component`を付けます。`Answer`を`Circle`と`Cross`に分けます。
3. `HalfForward`と`HalfLeft`に、床の中心から端までの長さをcmで入れます。entityの原点は床の中心に合わせます。
4. 2枚の床は、範囲が重ならないように離して置きます。
5. `Questions`に、問題文と答えを1問ずつ足します。

## 「こうしたい」のとき
### ボタンで始めたい
親のentityに`basic_interactable_component`を付けて、`OnSimulate`の先頭を差し替えます。

```verse
# Sleep(StartDelaySeconds) の代わりに置く
        if (Interactable := Entity.GetComponent[interactable_component]):
            Interactable.SucceededEvent.Await()
```
誰かが操作するまで1問目に進みません。

### 間違いの床を消して落としたい
```verse
# Ask の Judge と Sleep(RevealSeconds) の間に置く
        SetWrongSideSolid(Question.Answer, false)
        defer:
            SetWrongSideSolid(Question.Answer, true)
```
```verse
# class に足す
    SetWrongSideSolid(Answer:quiz_answer, Solid:logic):void =
        for:
            Side : Entity.FindDescendantComponents(quiz_side_component)
            Side.Answer <> Answer
            Mesh := Side.Entity.GetComponent[mesh_component]
        do:
            set Mesh.Visible = Solid
            set Mesh.Collidable = Solid
            set Mesh.Queryable = Solid
```
正解の床とメッシュの無い床には何もしないので、どちらも`for`の条件で外しています。戻す処理を`defer`に入れると、見せている途中でcomponentが終わっても床が消えたまま残りません。落ちた人を戻すには[落ちたら最後に立っていた場所へ戻す](FallReset.md)を組み合わせます。

### 全問正解の人にごほうびを渡したい
```verse
# class に足す
    PerfectSignal:event(player) = event(player){}

    PerfectEvent<public>():listenable(player) =
        PerfectSignal
```
```verse
# ShowResults の for の最後に置く
            if (Questions.Length > 0, GetCorrectCount(Player) = Questions.Length):
                PerfectSignal.Signal(Player)
```
渡す処理は、`PerfectEvent`をサブスクライブする別のcomponentに書きます。

## 気をつけること
- `Sleep(1.0)`を並べて数えるので、実際の時間は`AnswerSeconds`より数フレーム長くなります（[同フレームの処理順とSleepの使い分け](../01_VerseLanguage/FrameTimingAndSleep.md)）。
- 床のメッシュを拡大しても、判定の範囲は変わりません。`HalfForward`と`HalfLeft`も直してください。
- 途中から入った人の正解数は、入った後の問題だけです。結果の分母は全問の数になります。
- 出題はcomponentが動き始めてから1回だけです。ラウンドごとに出す場合は[プレイヤーの参加と、ラウンドの開始・終了の処理](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)の形で、ラウンドの開始から始めてください。

## 関連
- [投票でステージやルールを決める](VoteSelect.md)
- [残り時間を画面の上に出す](CountdownHud.md)
- [範囲検知の設計](../02_SceneGraphDesign/VolumeZoneDesign.md)
