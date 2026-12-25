# 選択肢のメニューを出して結果を受け取る

> 要約: 「はい・いいえ」や行き先選びなど、並んだ中から1つ選んでもらいたいときに使います。選ばれた番号がイベントで届きます。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

DefaultChoiceLabel<localizes>:message = "選択肢"

# 選択肢 1 つ
menu_choice := class<concrete>:
    @editable
    Label:message = DefaultChoiceLabel

# どのボタンが何番目かを覚えて、押されたら知らせる
menu_click_relay := class:
    Index:int
    Picked:event(int)

    OnClicked(Message:widget_message):void =
        Picked.Signal(Index)

# ボタンの仕掛けを使うと、選択肢のメニューを開く
choice_menu_device := class(creative_device):

    @editable
    OpenButton:button_device = button_device{}

    @editable
    Choices:[]menu_choice = array{}

    TitleText<localizes>:message = "どれにしますか"

    ChosenSignal:event(tuple(player, int)) = event(tuple(player, int)){}

    var Opened:[player]logic = map{}

    # 誰が何番目（0 始まり）を選んだかを知らせる
    ChosenEvent<public>():listenable(tuple(player, int)) =
        ChosenSignal

    OnBegin<override>()<suspends>:void =
        OpenButton.InteractedWithEvent.Subscribe(OnInteracted)

    OnInteracted(Agent:agent):void =
        if (Player := player[Agent], not Opened[Player]?, set Opened[Player] = true):
            spawn{Run(Player)}

    Run(Player:player)<suspends>:void =
        defer:
            Forget(Player)
        Answer := Ask(Player)
        if (Index := Answer?):
            ChosenSignal.Signal(Player, Index)

    # 選ばれた番号を返す。選ばずに抜けたら false
    Ask(Player:player)<suspends>:?int =
        var Result:?int = false
        if (PlayerUI := GetPlayerUI[Player], Choices.Length > 0):
            Picked := event(int){}
            Buttons := for (Choice : Choices):
                button_loud{DefaultText := Choice.Label}
            var Clicks:[]cancelable = array{}
            for (Index -> Button : Buttons):
                Relay := menu_click_relay{Index := Index, Picked := Picked}
                set Clicks += array{Button.OnClick().Subscribe(Relay.OnClicked)}
            Root := MakeMenu(Buttons)
            PlayerUI.AddWidget(Root, player_ui_slot{InputMode := ui_input_mode.All})
            defer:
                PlayerUI.RemoveWidget(Root)
                for (Click : Clicks):
                    Click.Cancel()
            set Result = AwaitPick(Player, PlayerUI, Buttons, Picked)
        Result

    # 押されるか、本人が抜けるまで待つ
    AwaitPick(Player:player, PlayerUI:player_ui, Buttons:[]button_loud, Picked:event(int))<suspends>:?int =
        var Result:?int = false
        race:
            block:
                Sleep(0.0)
                if (First := Buttons[0]):
                    PlayerUI.SetFocus(First)
                Index := Picked.Await()
                set Result = option{Index}
            WaitUntilLeft(Player)
        Result

    # メニューを開いている記録を消す
    Forget(Player:player):void =
        var NewOpened:[player]logic = map{}
        for (Key -> Value : Opened, Key <> Player):
            if (set NewOpened[Key] = Value) {}
        set Opened = NewOpened

    WaitUntilLeft(Player:player)<suspends>:void =
        loop:
            Left := GetPlayspace().PlayerRemovedEvent().Await()
            if (Left = Player):
                break

    # 画面の中央に、見出しとボタンを縦に並べる
    MakeMenu(Buttons:[]button_loud):canvas =
        Title := text_block:
            DefaultText := TitleText
            DefaultTextColor := NamedColors.White
            DefaultTextSize := 36.0
            DefaultJustification := text_justification.Center
        TitleRow := stack_box_slot:
            HorizontalAlignment := horizontal_alignment.Fill
            Widget := Title
        ButtonRows := for (Button : Buttons):
            stack_box_slot:
                HorizontalAlignment := horizontal_alignment.Fill
                Padding := margin{Top := 16.0}
                Widget := Button
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.5, Y := 0.5}, Maximum := vector2{X := 0.5, Y := 0.5}}
                    Alignment := vector2{X := 0.5, Y := 0.5}
                    SizeToContent := true
                    Widget := overlay:
                        Slots := array:
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.8}
                            overlay_slot:
                                Padding := margin{Left := 48.0, Top := 32.0, Right := 48.0, Bottom := 32.0}
                                Widget := stack_box:
                                    Orientation := orientation.Vertical
                                    Slots := array{TitleRow} + ButtonRows
```

## 全体の流れ
1. ボタンの仕掛けが使われたら、まだ開いていない人の`Run`を`spawn`します。
2. `Ask`が`Choices`の数だけボタンを作り、番号を持たせた`menu_click_relay`でクリックをサブスクライブします。
3. 押されるか、本人が抜けるまで待って`?int`を返します。
4. 番号があれば、`Run`が`ChosenSignal`で知らせます。

「聞いて答えを返す」`Ask`と、「答えをどうするか」を決める`Run`を分けています。画面の後片付けは`Ask`の中で終わるので、結果を使う側はメニューを閉じる処理を気にせずに済みます。

## 解説
### ボタンごとの番号は、受け取る側のclassに持たせる
```verse
menu_click_relay := class:
    Index:int
    Picked:event(int)

    OnClicked(Message:widget_message):void =
        Picked.Signal(Index)
```
`OnClick`が渡すのは`widget_message`で、何番目のボタンかは入っていません。ボタンの数は実行するまで決まらないので、番号を持つオブジェクトをボタンごとに作り、そのメソッドをサブスクライブします。ラムダやネストした関数に番号を覚えさせる書き方は、v44.10の時点では使えません（[Subscribeのcancelable管理](../01_VerseLanguage/SubscriptionLifecycle.md)）。

どの`menu_click_relay`も同じ`Picked`に知らせるので、待つ場所は1つで済みます。

### forで配列を作り、次のforでサブスクライブする
```verse
            Buttons := for (Choice : Choices):
                button_loud{DefaultText := Choice.Label}
```
`for`は本体の値を集めた配列を返すので、「選択肢の並び」がそのまま「ボタンの並び」になります（[for](../../verse-language/for.md)）。次の`for`でインデックスと一緒に回してサブスクライブし、`cancelable`を集めます。並び順が同じなので、インデックスがそのまま選んだ番号です。

### 答えは?intで返す
```verse
    AwaitPick(Player:player, PlayerUI:player_ui, Buttons:[]button_loud, Picked:event(int))<suspends>:?int =
        var Result:?int = false
```
「選ばれなかった」がある処理ですが、待つ関数に`<decides>`は付けられません（V3656）。そこで失敗ではなくoptionで表します。`Ask`も同じ型のまま返し、`Run`が`if (Index := Answer?):`で受けます（[decides](../../verse-language/decides.md)）。

`Result`に入れるのは、ボタンが押されたときだけです。本人が先に抜けた場合は`false`のまま返ります。

### 後片付けは、追加した直後のdeferにまとめる
```verse
            defer:
                PlayerUI.RemoveWidget(Root)
                for (Click : Clicks):
                    Click.Cancel()
```
`defer`は、書いたブロックを抜けるときに実行されます。ここでは`if`の中なので、`Result`を返すより前にメニューとサブスクライブが片付きます。`ChosenSignal`を受けた側が処理を始めるときには、メニューは残っていません（[defer](../../verse-language/defer.md)）。

「開いている」という記録を消す`defer`は`Run`の先頭にあり、結果を知らせ終わってから実行されます。

### 待つ前に、1回分の更新を入れている
```verse
                Sleep(0.0)
                if (First := Buttons[0]):
                    PlayerUI.SetFocus(First)
                Index := Picked.Await()
```
メニューを画面に足した直後ではなく、次の更新の後でフォーカスを当てています。`Choices.Length > 0`は先に調べていますが、配列の取り出しは失敗する可能性がある式なので`if`が要ります。

`Signal`はためておかれないので、`Picked.Await()`に進む前に押された分は受け取れません。`Await`の前の待ちは、これ以上増やさないでください（[eventとtaskの意味](../01_VerseLanguage/EventAndTaskSemantics.md)）。

### 閉じる理由を2つ並べる
`AwaitPick`の`race`には、ボタン待ちと本人の退出を並べています。どちらかが終わると、もう一方は取り消されます（[race](../../verse-language/race.md)）。ボタンだけを待つと、選ぶ前に抜けた人のタスクが残ります。

`race`を`Ask`に直接書かないのは、Verse VMを使わないセッションでは、`defer`と同じ関数の`race`で待っている間に止められると、その`defer`が実行されないためです（[deferによる後片付けの一元化](../01_VerseLanguage/DeferCleanup.md)の4）。

メニューが2つ開くのを防ぐ条件は、[会話ウィンドウ](DialogBox.md)と同じく、確認と記録を1つの`if`に並べる書き方です。

### 外にはlistenableを見せる
```verse
    ChosenEvent<public>():listenable(tuple(player, int)) =
        ChosenSignal
```
誰が何番を選んだかをtupleで渡し、外からは`Signal`できないようにしています。

## 置き方
1. レベルにbutton_deviceと`choice_menu_device`を置きます。
2. `OpenButton`にbutton_deviceを指定します。
3. `Choices`に要素を足して、それぞれの`Label`を入れます。
4. 結果を使う側で`ChosenEvent`を受け取ります。

## 「こうしたい」のとき
### 結果を別の仕掛けで受け取りたい
```verse
# 別の creative_device。Menu にレベルの choice_menu_device を指定する
    @editable
    Menu:choice_menu_device = choice_menu_device{}

    OnBegin<override>()<suspends>:void =
        loop:
            Chosen := Menu.ChosenEvent().Await()
            if (Chosen(1) = 0):
                Print("first choice")
```
`Chosen(0)`がプレイヤー、`Chosen(1)`が0始まりの番号です。受け取ったあとに`Sleep`などの待ちを入れると、その間に選んだ人の分を取りこぼします。待つ処理は`spawn`で分けてください。

### 時間が切れたら閉じたい
```verse
# AwaitPick の race を差し替える。15 秒で false のまま閉じる
        race:
            block:
                Sleep(0.0)
                if (First := Buttons[0]):
                    PlayerUI.SetFocus(First)
                Index := Picked.Await()
                set Result = option{Index}
            WaitUntilLeft(Player)
            Sleep(15.0)
```
投票のように全員を待たせたくない場面で使えます。

## 気をつけること
選ばずに閉じるボタンはありません。必要なら「やめる」の選択肢を足してください。

選択肢が多いと画面からはみ出します。目安として数個までにして、多い場合はページを分けてください。

ゲームパッドで操作するときの設定は、[ゲームパッドのフォーカス](../03_UI_Presentation/GamepadFocusNavigation.md)にあります。

## 関連
- [メニューの入力](../03_UI_Presentation/MenuInputMapping.md)
- [会話ウィンドウ](DialogBox.md)
