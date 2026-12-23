# 「次へ」で読み進める会話の窓

> 要約: 案内役の話や操作の説明を、数ページに分けて読ませたいときに使います。ボタンの仕掛けを使うと開き、読み終わると閉じます。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

DefaultDialogLine<localizes>:message = "ようこそ。ここから先は足元に気をつけてください。"

# 会話の 1 ページ
dialog_line := class<concrete>:
    @editable
    Text:message = DefaultDialogLine

# ボタンの仕掛けを使うと、会話の窓を開く
dialog_box_device := class(creative_device):

    @editable
    TalkButton:button_device = button_device{}

    @editable
    Lines:[]dialog_line = array{}

    WindowWidth:float = 900.0
    WindowHeight:float = 260.0
    ScreenMargin:float = 120.0

    NextText<localizes>:message = "次へ"

    # 仕掛けが終わるときに、開いている窓を全部閉じる
    CloseEvent:event() = event(){}

    var Talking:[player]logic = map{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            TalkButton.InteractedWithEvent.Subscribe(OnInteracted)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        CloseEvent.Signal()

    OnInteracted(Agent:agent):void =
        # 開いている間は、2 枚目を出さない
        if (Player := player[Agent], not Talking[Player]?, set Talking[Player] = true):
            spawn{Talk(Player)}

    Talk(Player:player)<suspends>:void =
        defer:
            Forget(Player)
        if (PlayerUI := GetPlayerUI[Player], Lines.Length > 0):
            Body := text_block:
                DefaultTextColor := NamedColors.White
                DefaultTextSize := 28.0
                AutoWrap := true
            NextButton := button_loud{DefaultText := NextText}
            Window := MakeWindow(Body, NextButton)
            PlayerUI.AddWidget(Window, player_ui_slot{InputMode := ui_input_mode.All})
            defer:
                PlayerUI.RemoveWidget(Window)
            WaitForClose(Player, PlayerUI, Body, NextButton)

    # 読み終わる、本人が抜ける、仕掛けが終わる、のどれかまで待つ
    WaitForClose(Player:player, PlayerUI:player_ui, Body:text_block, NextButton:button_loud)<suspends>:void =
        race:
            block:
                Sleep(0.0)
                PlayerUI.SetFocus(NextButton)
                ShowLines(Body, NextButton)
            WaitUntilLeft(Player)
            CloseEvent.Await()

    ShowLines(Body:text_block, NextButton:button_loud)<suspends>:void =
        for (Line : Lines):
            Body.SetText(Line.Text)
            NextButton.OnClick().Await()

    # 開いている印を消す
    Forget(Player:player):void =
        var NewTalking:[player]logic = map{}
        for (Key -> Value : Talking, Key <> Player):
            if (set NewTalking[Key] = Value) {}
        set Talking = NewTalking

    WaitUntilLeft(Player:player)<suspends>:void =
        loop:
            Left := GetPlayspace().PlayerRemovedEvent().Await()
            if (Left = Player):
                break

    # 画面の下の中央に置く。本文は上、ボタンは右下
    MakeWindow(Body:text_block, NextButton:button_loud):canvas =
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.5, Y := 1.0}, Maximum := vector2{X := 0.5, Y := 1.0}}
                    Alignment := vector2{X := 0.5, Y := 1.0}
                    Offsets := margin{Top := -ScreenMargin, Right := WindowWidth, Bottom := WindowHeight}
                    SizeToContent := false
                    Widget := overlay:
                        Slots := array:
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.8}
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Padding := margin{Left := 32.0, Top := 24.0, Right := 32.0, Bottom := 24.0}
                                Widget := stack_box:
                                    Orientation := orientation.Vertical
                                    Slots := array:
                                        stack_box_slot:
                                            HorizontalAlignment := horizontal_alignment.Fill
                                            VerticalAlignment := vertical_alignment.Top
                                            Distribution := option{1.0}
                                            Widget := Body
                                        stack_box_slot:
                                            HorizontalAlignment := horizontal_alignment.Right
                                            Widget := NextButton
```

## 全体の流れ
1. ボタンの仕掛けが使われたら、まだ開いていない人に印を付けて`Talk`を`spawn`します。
2. `Talk`は窓を作って画面に足し、`WaitForClose`を呼びます。その中の`ShowLines`が1ページずつ本文を替えます。
3. 読み終わる、本人が抜ける、仕掛けが終わる、のどれかで`race`が終わります。
4. 抜けるときに`defer`が窓を外し、開いている印を消します。

1人の会話を1本のタスクにしているので、今どのページかを変数で持つ必要がありません。窓を足す所と外す所は、どちらも`Talk`にあります。

## 解説
### 「開いていないなら開く」を1つの条件で行う
```verse
# 断片
        if (Player := player[Agent], not Talking[Player]?, set Talking[Player] = true):
            spawn{Talk(Player)}
```
`Talking[Player]?`は、キーが無いときも失敗するので、`not`を付けると「まだ開いていない」だけが通ります。確認と印付けを同じ条件に並べ、どれかが失敗すれば印も付きません。外れたときにすることは無いので、まとめています。

`spawn`は条件に入れられないので（V3512）、本体に置きます（[spawn](../../verse-language/spawn.md)）。

### ページめくりは、forの中で待つだけ
```verse
# 断片
        for (Line : Lines):
            Body.SetText(Line.Text)
            NextButton.OnClick().Await()
```
`for`の本体では`<suspends>`の関数を呼べます。条件の中では呼べないので、待ちは本体に書きます（[for](../../verse-language/for.md)）。クリックのたびに番号を進めるコールバックと違い、上から順に読めて、ページ数を超える心配もありません。

### deferは、外側と内側の2段にする
```verse
# 断片
        defer:
            Forget(Player)
        if (PlayerUI := GetPlayerUI[Player], Lines.Length > 0):
```
印は`spawn`の前に付いているので、画面が取れない場合や`Lines`が空の場合にも消す必要があります。そこで`Forget`の`defer`は`if`の外に置きます。

窓を外す`defer`は、`AddWidget`の直後に置きます。`defer`は、その行まで来て初めて予約されるので、足していない窓を外すことはありません。内側のブロックを先に抜けるので、窓を外してから印が消えます（[defer](../../verse-language/defer.md)）。

### 閉じる理由はraceに並べる
```verse
# 断片
            WaitUntilLeft(Player)
            CloseEvent.Await()
```
ボタンだけを待つと、読んでいる途中で抜けた人のタスクが残ります。`race`は最初に終わった分岐で決まり、残りを取り消すので、3つの終わり方を分岐にするだけで済みます（[race](../../verse-language/race.md)）。

`race`は`Talk`に直接書かず、`WaitForClose`に分けています。Verse VMを使わないセッションでは、`defer`と同じ関数の`race`で待っている間に止められると、その`defer`が実行されないためです（[DeferCleanup](../01_VerseLanguage/DeferCleanup.md)の4）。

`CloseEvent`が要るのは、`spawn`した`Talk`が購読の解除では止まらないからです。`OnEnd`で`Signal`すると、開いている全員の`race`が終わります。

### 退出は、本人の分が来るまで待ち直す
```verse
# 断片
            Left := GetPlayspace().PlayerRemovedEvent().Await()
            if (Left = Player):
                break
```
このイベントは誰が抜けても起きます。そのため`loop`で受け直し、自分の会話の相手のときだけ抜けます。抜けた後に`race`が残りの分岐を止めます。

### 入力を奪う窓は、フォーカスまで面倒を見る
```verse
# 断片
                Sleep(0.0)
                PlayerUI.SetFocus(NextButton)
```
窓は`ui_input_mode.All`で足すので、閉じ忘れると操作を奪ったままになります。上の`defer`が効くのはここです。

`SetFocus`は、足した窓が次の更新を迎えてから呼んでいます（[プレイヤー単位Widgetの基底設計](../03_UI_Presentation/PlayerWidgetLifecycle.md)）。

## 置き方
1. レベルにbutton_deviceと`dialog_box_device`を置きます。
2. `TalkButton`にbutton_deviceを指定します。
3. `Lines`に要素を足して、ページごとの`Text`を入れます。

## 「こうしたい」のとき
### 読み終わったら何かしたい
```verse
# 断片: class に FinishedSignal を足し、WaitForClose の race を差し替える
    FinishedSignal:event(player) = event(player){}

        race:
            block:
                Sleep(0.0)
                PlayerUI.SetFocus(NextButton)
                ShowLines(Body, NextButton)
                FinishedSignal.Signal(Player)
            WaitUntilLeft(Player)
            CloseEvent.Await()
```
最後まで読んだ人だけに知らせます。途中で抜けた場合は呼ばれません。

### 押さなくても先へ進むようにしたい
```verse
# 断片: ShowLines を差し替える。6 秒たつと次のページになる
    ShowLines(Body:text_block, NextButton:button_loud)<suspends>:void =
        for (Line : Lines):
            Body.SetText(Line.Text)
            race:
                block:
                    NextButton.OnClick().Await()
                Sleep(6.0)
```
押すか時間がたつかの早い方で進みます。長い文のページがあるときは、時間を長めにしてください。

## 気をつけること
`Lines`が空の場合は何も出ません。

リスポーンやラウンド終了で閉じたい場合は、`race`にそのイベントを待つ行を足してください（[プレイヤー単位Widgetの基底設計](../03_UI_Presentation/PlayerWidgetLifecycle.md)）。

ゲームパッドで操作するときの設定は、[ゲームパッドのフォーカス](../03_UI_Presentation/GamepadFocusNavigation.md)にあります。

## 関連
- [プレイヤー単位Widgetの基底設計](../03_UI_Presentation/PlayerWidgetLifecycle.md)
- [選択肢のメニュー](ChoiceMenu.md)
