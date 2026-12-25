# プレイヤー単位 Widget の基底クラス（表示・待機・自動クローズ）

> 要約: UIを閉じたつもりがボタン待ちが残る、退出やリスポーンで画面が閉じない、入力を奪ったままになる、というバグを防ぐ基底クラスの形です。
> 対象: UEFN v43.00

## 外から閉じられると待ちが残る

ボタン待ちを書いたUIは、退出・リスポーン・ラウンド終了・強制テレポートのように外から閉じられると、待機だけが残り続ける事故が起きます。

機能ごとに`AddWidget`や`RemoveWidget`、入力モード、フォーカスを書いていると、二重表示や閉じ忘れ、入力を奪ったままになるバグもあちこちで起きます。自前の「表示中フラグ」が、実際のWidgetの状態とずれることもあります。

## 作り方

### 1. 基底クラスは「Player・表示中Widget・HiddenEvent」を持ち、Hideは必ずSignalする

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/UI }

# 派生クラスは CreateWidget だけを実装する。呼び出し側: 機能の開始・終了処理から Show() / Hide() を呼ぶ
player_widget_base := class<abstract>:
    Player:player
    HiddenEvent:event() = event(){}
    InputMode:ui_input_mode = ui_input_mode.None
    var Current:?widget = false

    CreateWidget():widget

    Show():void =
        if (PlayerUI := GetPlayerUI[Player]):
            if (W := Current?):
                # 表示中の再 Show はフォーカス掛け直しのみ
                if (InputMode = ui_input_mode.All):
                    PlayerUI.SetFocus(W)
            else:
                W := CreateWidget()
                PlayerUI.AddWidget(W, player_ui_slot{InputMode := InputMode})
                set Current = option{W}

    Hide():void =
        if (PlayerUI := GetPlayerUI[Player], W := Current?):
            PlayerUI.RemoveWidget(W)
        set Current = false
        HiddenEvent.Signal()                    # PlayerUI が取れなくても必ず通知
```

派生クラスは`CreateWidget`だけを書けばいい基底クラスです。`Hide()`は、`GetPlayerUI[]`が失敗する退出済みの場合も、必ず`HiddenEvent.Signal()`します。待っている側はこのイベントで抜けるためです。

二重表示は自前のフラグではなく、表示中のWidgetを持っているか（optionや、プレイヤーからWidgetへのmap）で判定します。

このコードは複数の実装を合わせた最小の形です。`SetFocus`を呼ぶタイミングは、`AddWidget`の直後ではなく、表示後の自作の`OnShown`のような処理の後が確実です（[ゲームパッドのフォーカスと方向移動](GamepadFocusNavigation.md)）。

### 2. 入力モードは2種類の派生クラスで固定する

表示だけのHUDは`ui_input_mode.None`にして、移動やカメラ操作を奪わないようにします。操作するメニューは`ui_input_mode.All`にして、表示後に`SetFocus`します。

最初の`SetFocus`は派生側か呼び出し側が表示後に行います。1のサンプルにある`SetFocus`は、表示中にもう一度Showが呼ばれたときの掛け直しだけです。機能側は「HUD派生」か「メニュー派生」を選んで`CreateWidget`を書くだけにして、入力モードを機能ごとに指定させないようにします。

### 3. ボタン待ちはraceでHiddenEventと並べ、値を返させてraceの外でHideする

```verse
# NG: race の処理の中で Hide() すると、HiddenEvent 側の処理が先に完了して後続が打ち切られる
Choice := race:
    block:
        HiddenEvent.Await()
        0
    block:
        OkButton.OnClick().Await()
        Hide()
        1
```

これはやってはいけない形です。raceの処理の中で`Hide()`すると、HiddenEvent側の処理が先に完了して、後の処理が打ち切られます。

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/UI }

# 呼び出し側: <suspends> の関数の中で RunDialog() を呼び、戻り値（0 = 閉じられた / 1 = OK / 2 = キャンセル）で次の画面を決める
dialog_demo := class:
    OkButton:button_regular = button_regular{}
    CancelButton:button_regular = button_regular{}
    HiddenEvent:event() = event(){}

    Hide():void =
        HiddenEvent.Signal()

    RunDialog()<suspends>:int =
        Choice := race:
            block:
                HiddenEvent.Await()
                0
            block:
                OkButton.OnClick().Await()
                1
            block:
                CancelButton.OnClick().Await()
                2
        Hide()        # race の外で閉じる
        Choice
```

こちらはそれぞれの処理に値を返させて、raceを抜けてから`Hide`する形です。閉じる前に必要な通知があれば、Hideより先にSignalしてあげましょう。

### 4. 管理componentがプレイヤー→Widgetのmapを持ち、外部要因で自動クローズ

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/UI }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/UI }

# 基底クラス: 1 の player_widget_base と同じ形
player_widget_base := class<abstract>:
    Player:player
    HiddenEvent:event() = event(){}
    InputMode:ui_input_mode = ui_input_mode.None
    var Current:?widget = false

    CreateWidget():widget

    Show():void =
        if (PlayerUI := GetPlayerUI[Player]):
            if (W := Current?):
                if (InputMode = ui_input_mode.All):
                    PlayerUI.SetFocus(W)
            else:
                W := CreateWidget()
                PlayerUI.AddWidget(W, player_ui_slot{InputMode := InputMode})
                set Current = option{W}

    Hide():void =
        if (PlayerUI := GetPlayerUI[Player], W := Current?):
            PlayerUI.RemoveWidget(W)
        set Current = false
        HiddenEvent.Signal()

# 派生クラスは CreateWidget だけを実装する
simple_hud_widget := class<final>(player_widget_base):
    CreateWidget<override>():widget = canvas{}

# 置き場所: 1 つの entity に付ける。ほかの機能が Open / Close / CloseAll を呼ぶ
widget_manager_component<public> := class<final_super>(component):
    var Widgets:[player]simple_hud_widget = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    Open<public>(Player:player):void =
        if (not Widgets[Player]):
            Widget := simple_hud_widget{Player := Player}
            Widget.Show()
            if (set Widgets[Player] = Widget) {}

    Close<public>(Player:player):void =
        if (Widget := Widgets[Player]):
            Widget.Hide()
        var Rest:[player]simple_hud_widget = map{}
        for (Key -> Value : Widgets, Key <> Player):
            if (set Rest[Key] = Value) {}
        set Widgets = Rest

    # playspace のプレイヤー一覧ではなく map のキーを回すので、退出済みのプレイヤーの分も閉じる
    CloseAll<public>():void =
        for (Player -> Widget : Widgets):
            Widget.Hide()
        set Widgets = map{}

    # 退出での自動クローズ。リスポーン・死亡・ラウンド終了などのタイミングでも、同じように Close を呼ぶ
    OnPlayerRemoved(Player:player):void =
        Close(Player)
```

`[player]player_widget_base`を持つ抽象componentがshow/hideのイベントを受けて、派生には`CreateWidget`だけを任せます。上のサンプルは、その考え方を1つのwidgetで書いた形です。サンプルは退出（`PlayerRemovedEvent`）で閉じていますが、リスポーン、強制テレポート、キャラクターの死亡、ラウンド終了でも、同じように閉じる処理を呼んでください。

全部閉じるときは、playspaceのプレイヤー一覧ではなくmapのキーを回します。こうすると退出した人の分も閉じられます。ずっと出しておくHUDだけは、「リスポーン後も残す」フラグをオーバーライドして残してください。

閉じた後は、widget側の後始末の関数（自作の`OnRemoved`で、Epicのイベントではありません）を呼んで、ボタンのSubscribeを解除します。サブスクライブが残るのを防ぐためです。

### 5. 表示する期間は、実行関数のraceとdeferで区切る

内部の実行関数は`race: Run() / HiddenEvent.Await() / 死亡待ち`の形で回して、どれで終わっても`Hide`します。

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/UI }

# 呼び出し側: 演出の開始処理（<suspends> の関数の中）から ShowCutIn(Player) を呼ぶ
ShowCutIn(Player:player)<suspends>:void =
    if (PlayerUI := GetPlayerUI[Player]):
        W := canvas{}
        PlayerUI.AddWidget(W, player_ui_slot{ZOrder := 1000, InputMode := ui_input_mode.None})
        defer:
            PlayerUI.RemoveWidget(W)
        Sleep(2.0)
```

カットインのような割り込み表示は、毎回生成して、`RemoveWidget`を`defer`に置きます。ラウンド終了でraceが打ち切られても残らず、途中参加や退出の後始末も要りません。

### 6. 開いているUIの数を基底クラスで数える

新しく作ったときだけ+1、実際に外したときだけ−1します。表示中の再Showはフォーカスの掛け直しなので数えません。「ほかのUIが0のときだけ、メインHUDの入口ボタンを出す」といった条件に使えます。

## やりがちな失敗

- raceの処理の中で`Hide`すると、後の処理が消えます。
- `Hide()`の先頭で`GetPlayerUI[]`に失敗してreturnすると、HiddenEventがSignalされず待っている処理が残り続けます。
- 二重表示のチェックに、独立したboolのフラグは使わないでください。
- 「倒されたら閉じる」を、表示中のUIごとに毎フレーム`IsActive[]`を確かめるループで作るのは避けます。同時に開く人数分の30 Hzループになるためです。`EliminatedEvent()`や退出、状態変化のイベントをraceで待ちましょう（5）。
- 上位のManagerから`Controllers[P].HudWidget.Panel.UpdateX(...)`のようにUIの中身を直接たどるのも避けます。UIの構造を変えるとあちこちが壊れるので、controllerのメソッドかイベントにまとめてあげます（[ロジックと見た目の分離](PresentationDecoupling.md)）。

## 関連
- [ゲームパッドのフォーカスと方向移動](GamepadFocusNavigation.md)
- [メニュー表示中の入力](MenuInputMapping.md)
- [ロジックと見た目の分離](PresentationDecoupling.md)
- [Fortnite標準HUDの表示制御](FortniteHUDControl.md)
