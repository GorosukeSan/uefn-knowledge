# 「次へ」で読み進める会話ウィンドウ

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

# ボタンの仕掛けを使うと、会話ウィンドウを開く
dialog_box_device := class(creative_device):

    @editable
    TalkButton:button_device = button_device{}

    @editable
    Lines:[]dialog_line = array{}

    WindowWidth:float = 900.0
    WindowHeight:float = 260.0
    ScreenMargin:float = 120.0

    NextText<localizes>:message = "次へ"

    var Talking:[player]logic = map{}

    OnBegin<override>()<suspends>:void =
        TalkButton.InteractedWithEvent.Subscribe(OnInteracted)

    OnInteracted(Agent:agent):void =
        # 開いている間は、2 つ目を出さない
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

    # 読み終わるか、本人が抜けるまで待つ
    WaitForClose(Player:player, PlayerUI:player_ui, Body:text_block, NextButton:button_loud)<suspends>:void =
        race:
            block:
                Sleep(0.0)
                PlayerUI.SetFocus(NextButton)
                ShowLines(Body, NextButton)
            WaitUntilLeft(Player)

    ShowLines(Body:text_block, NextButton:button_loud)<suspends>:void =
        for (Line : Lines):
            Body.SetText(Line.Text)
            NextButton.OnClick().Await()

    # ウィンドウを開いている記録を消す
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
1. ボタンの仕掛けが使われたら、まだ開いていない人を「開いている」と記録して`Talk`を`spawn`します。
2. `Talk`はウィンドウを作って画面に足し、`WaitForClose`を呼びます。その中の`ShowLines`が1ページずつ本文を替えます。
3. 読み終わるか、本人が抜けると、`race`が終わります。
4. 抜けるときに`defer`がウィンドウを外し、「開いている」という記録を消します。

1人の会話を1本のタスクにしているので、今どのページかを変数で持つ必要がありません。ウィンドウを足す所と外す所は、どちらも`Talk`にあります。

## 解説
### 「開いていないなら開く」を1つの条件で行う
```verse
        if (Player := player[Agent], not Talking[Player]?, set Talking[Player] = true):
            spawn{Talk(Player)}
```
`Talking[Player]?`は、キーが無いときも失敗するので、`not`を付けると「まだ開いていない」だけが通ります。確認と記録を同じ条件に並べているので、どれかが失敗すれば記録も残りません。条件に合わないときにすることは無いので、まとめています。

`spawn`は条件に入れられないので（V3512）、本体に置きます（[spawn](../../verse-language/spawn.md)）。

### ページめくりは、forの中で待つだけ
```verse
        for (Line : Lines):
            Body.SetText(Line.Text)
            NextButton.OnClick().Await()
```
`for`の本体では`<suspends>`の関数を呼べます。条件の中では呼べないので、待ちは本体に書きます（[for](../../verse-language/for.md)）。クリックのたびに番号を進めるコールバックと違い、上から順に読めて、ページ数を超える心配もありません。

### deferは、外側と内側の2段にする
```verse
        defer:
            Forget(Player)
        if (PlayerUI := GetPlayerUI[Player], Lines.Length > 0):
```
「開いている」という記録は`spawn`の前に付けているので、画面のUIを取得できない場合や`Lines`が空の場合にも消す必要があります。そこで`Forget`の`defer`は`if`の外に置きます。

ウィンドウを外す`defer`は、`AddWidget`の直後に置きます。`defer`は、その行まで来て初めて予約されるので、足していないウィンドウを外すことはありません。内側のブロックを先に抜けるので、ウィンドウを外してから記録が消えます（[defer](../../verse-language/defer.md)）。

### 閉じる理由はraceに並べる
```verse
            WaitUntilLeft(Player)
```
ボタンだけを待つと、読んでいる途中で抜けた人のタスクが残ります。`race`はどれか1つが終わると残りを取り消すので、閉じるきっかけになる処理を並べるだけで済みます（[race](../../verse-language/race.md)）。

`race`は`Talk`に直接書かず、`WaitForClose`に分けています。Verse VMを使わないセッションでは、`defer`と同じ関数の`race`で待っている間に止められると、その`defer`が実行されないためです（[deferによる後片付けの一元化](../01_VerseLanguage/DeferCleanup.md)の4）。

### 退出は、本人の分が来るまで待ち直す
```verse
            Left := GetPlayspace().PlayerRemovedEvent().Await()
            if (Left = Player):
                break
```
このイベントは誰が抜けても起きます。そのため`loop`で受け直し、自分の会話の相手のときだけ抜けます。抜けた後に`race`が残りの処理を止めます。

### 入力を受け取るウィンドウでは、フォーカスも設定する
```verse
                Sleep(0.0)
                PlayerUI.SetFocus(NextButton)
```
ウィンドウは`ui_input_mode.All`で足すので、閉じ忘れると入力がウィンドウに取られたままになります。それを防いでいるのが上の`defer`です。

`SetFocus`は、ウィンドウを足して、次の更新が来てから呼んでいます（[プレイヤー単位Widgetの基底クラス](../03_UI_Presentation/PlayerWidgetLifecycle.md)）。

## 置き方
1. レベルにbutton_deviceと`dialog_box_device`を置きます。
2. `TalkButton`にbutton_deviceを指定します。
3. `Lines`に要素を足して、ページごとの`Text`を入れます。

## 「こうしたい」のとき
### 読み終わったら何かしたい
```verse
# class に FinishedSignal を足し、WaitForClose の race を差し替える
    FinishedSignal:event(player) = event(player){}

        race:
            block:
                Sleep(0.0)
                PlayerUI.SetFocus(NextButton)
                ShowLines(Body, NextButton)
                FinishedSignal.Signal(Player)
            WaitUntilLeft(Player)
```
最後まで読んだ人だけに知らせます。途中で抜けた場合は呼ばれません。

### 押さなくても先へ進むようにしたい
```verse
# ShowLines を差し替える。6 秒たつと次のページになる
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

リスポーンやラウンド終了で閉じたい場合は、`race`にそのイベントを待つ行を足してください（[プレイヤー単位Widgetの基底クラス](../03_UI_Presentation/PlayerWidgetLifecycle.md)）。

ゲームパッドで操作するときの設定は、[ゲームパッドのフォーカス](../03_UI_Presentation/GamepadFocusNavigation.md)にあります。

## 関連
- [プレイヤー単位Widgetの基底クラス](../03_UI_Presentation/PlayerWidgetLifecycle.md)
- [選択肢のメニュー](ChoiceMenu.md)
