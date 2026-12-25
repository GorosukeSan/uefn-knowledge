# プレイヤーごとの得点を画面に出す

> 要約: 取った点がすぐ自分の画面に出てほしいときに使います。右上に「得点」を出し、点が増えるたびに書き換えます。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# 画面の右上に、自分の得点を出す
score_hud_device := class(creative_device):

    # 作動するたびに、作動させた人へ 1 回分の点を足す
    @editable
    ScoreTrigger:trigger_device = trigger_device{}

    @editable
    PointsPerTrigger:int = 10

    ScreenMargin:float = 40.0

    ScoreText<localizes>(Score:int):message = "得点 {Score}"

    var Scores:[player]int = map{}
    var Labels:[player]text_block = map{}

    OnBegin<override>()<suspends>:void =
        # 始め直しても前の状態が残らないようにする
        set Scores = map{}
        set Labels = map{}
        GetPlayspace().PlayerAddedEvent().Subscribe(OnPlayerAdded)
        GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)
        ScoreTrigger.TriggeredEvent.Subscribe(OnTriggered)
        for (Player : GetPlayspace().GetPlayers()):
            OnPlayerAdded(Player)

    AddScore<public>(Player:player, Amount:int):void =
        var Score:int = Amount
        if (Current := Scores[Player]):
            set Score += Current
        if (set Scores[Player] = Score) {}
        if (Label := Labels[Player]):
            Label.SetText(ScoreText(Score))

    OnTriggered(MaybeAgent:?agent):void =
        if (Player := player[MaybeAgent?]):
            AddScore(Player, PointsPerTrigger)

    OnPlayerAdded(Player:player):void =
        if (not Labels[Player], PlayerUI := GetPlayerUI[Player]):
            Label := text_block:
                DefaultText := ScoreText(0)
                DefaultTextColor := NamedColors.White
                DefaultTextSize := 36.0
            PlayerUI.AddWidget(MakeRoot(Label))
            if (set Labels[Player] = Label) {}
            # すでに点があれば、その値を出す
            AddScore(Player, 0)

    OnPlayerRemoved(Player:player):void =
        # まだいる人に届いた場合は、片付けない
        if (GetPlayspace().GetPlayers().Find[Player]):
            return
        var NewScores:[player]int = map{}
        for (Key -> Value : Scores, Key <> Player):
            if (set NewScores[Key] = Value) {}
        set Scores = NewScores
        var NewLabels:[player]text_block = map{}
        for (Key -> Value : Labels, Key <> Player):
            if (set NewLabels[Key] = Value) {}
        set Labels = NewLabels

    # 右上に寄せて、うしろに黒い下地を敷く
    MakeRoot(Label:text_block):canvas =
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 1.0, Y := 0.0}, Maximum := vector2{X := 1.0, Y := 0.0}}
                    Alignment := vector2{X := 1.0, Y := 0.0}
                    Offsets := margin{Left := -ScreenMargin, Top := ScreenMargin}
                    SizeToContent := true
                    Widget := overlay:
                        Slots := array:
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.6}
                            overlay_slot:
                                Padding := margin{Left := 24.0, Top := 8.0, Right := 24.0, Bottom := 8.0}
                                Widget := Label
```

## 全体の流れ
1. 参加・退出・トリガーの3つをサブスクライブし、すでにいる人にも画面を作ります。
2. トリガーが作動すると、作動させた人の`Scores`に点を足します。
3. 足した後、その人の文字だけを`SetText`で書き換えます。
4. 抜けた人の分は、2つのmapから外します。

点（`Scores`）と文字（`Labels`）を別々に持つのは、画面が出せない人の点も残すためです。文字は書き換えに使います。

## 解説
### 画面の部品は、人をキーにして持つ
```verse
    var Scores:[player]int = map{}
    var Labels:[player]text_block = map{}
```
1つの`text_block`を全員で使い回すと、誰かの点が全員の画面に出ます。部品は親を1つしか持てないので、下地ごと人数分作ります。キーが`player`なのは、相手がキャラクターではなく「画面の持ち主」だからです。リスポーンしても同じキーで取り出せます。

画面に足すのは`Label`を包んだ外側の`canvas`なので、中の`Label`を覚えておかないと後で文字を書き換えられません。`SetText`で済むので、部品は作り直しません。

### 2重に作らない条件は、1つにまとめる
```verse
        if (not Labels[Player], PlayerUI := GetPlayerUI[Player]):
```
`OnPlayerAdded`は、参加のイベントと、`OnBegin`で今いる人を回す`for`の両方から呼ばれます。参加のイベントが同じ人で2回届いた例もあるので、何度呼ばれても1つしか作らないように`not Labels[Player]`で防ぎます。サブスクライブと`for`の間に待ちが無ければ、どちらを先に書いても取りこぼしは起きません（[参加とラウンド](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)）。

「もう作ってある」と「画面のUIを取得できない」は、どちらも何もしないので、同じ条件に並べています。作った後の`AddScore(Player, 0)`は、0点を足して表示を通すためのものです。点を先に持っていた人にはその値が出ます。

### 点の記録と表示は、条件を分ける
```verse
        if (set Scores[Player] = Score) {}
        if (Label := Labels[Player]):
            Label.SetText(ScoreText(Score))
```
mapへの書き込みは失敗する可能性がある式なので、`if`などの失敗コンテキストが要ります。本体ですることは無いので`{}`です。

この2つは1つの`if`にまとめません。まとめると、文字がまだ無い人は条件全体が失敗し、直前に書いた点までロールバックされます（[failure](../../verse-language/failure.md)）。画面が無くても点は残したいので、分けています。

### messageは引数付きの関数で作る
```verse
    ScoreText<localizes>(Score:int):message = "得点 {Score}"
```
`text_block`が受け取るのは`string`ではなく`message`です。数字を差し込むときは、文を丸ごと引数付きの`<localizes>`にします。この形の関数は`if`の条件の中では呼べない（V3512）ので、サンプルでは本体で呼んでいます（[localizes](../../verse-language/localizes.md)）。

### 退出した人の分は、残す物で作り直す
```verse
        for (Key -> Value : Scores, Key <> Player):
            if (set NewScores[Key] = Value) {}
```
ここで使えるmapにはキーを消す書き方が無いので、残すキーだけを新しいmapに入れ直します（[map](../../verse-language/map.md)）。誰を残すかは`for`の条件、書き込みは本体、という分け方です。消さないと、長いセッションで使わない部品がたまります。

### 開始時に、前の記録を空にする
```verse
        set Scores = map{}
        set Labels = map{}
```
ゲームが終わって始め直されると、`OnBegin`がもう一度走ることがあります（[エフェクト指定子とno_rollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)の9-4）。`Labels`に前の分が残っていると「作ってある」と見なされ、得点が出ません。`Scores`が残っていると、前のゲームの点から始まります。

## 置き方
1. レベルに`score_hud_device`を置きます。
2. `ScoreTrigger`に、点を入れたいtrigger_deviceを指定します。
3. `PointsPerTrigger`に1回分の点を入れます。

## 「こうしたい」のとき
### 全員の合計も出したい
```verse
# class に足し、AddScore の最後で AddTotal(Amount) を呼ぶ
    var Total:int = 0

    TotalText<localizes>(Score:int):message = "全員 {Score}"

    AddTotal(Amount:int):void =
        set Total += Amount
        for (Label : Labels):
            Label.SetText(TotalText(Total))
```
自分の点の代わりに合計を出す形です。参加したときも`AddScore(Player, 0)`を通るので、途中から入った人にも今の合計が出ます。`OnBegin`の先頭で、`Total`も0に戻してください。両方を出す場合は、文字をもう1つ作ってください。

### 目標の点に届いたら知らせたい
```verse
# GoalScore は @editable の並びに足す。if は AddScore の最後に置く
    @editable
    GoalScore:int = 100

    GoalSignal:event(player) = event(player){}

        if (Score >= GoalScore, Score - Amount < GoalScore):
            GoalSignal.Signal(Player)
```
超えた瞬間の1回だけ知らせます。勝敗の処理は、このイベントを受ける側に置きます。

## 気をつけること
ほかの仕掛けからトリガーを直接作動させると、作動させた人がいないことがあります。そのときは点を足しません。

得点はこのセッションの中だけです。次のセッションに残すには、セーブが必要です。

同じ画面にほかのHUDも出す場合は、場所が重ならないようにしてください（[重ね表示と表示切替](../03_UI_Presentation/WidgetLayeringAndVisibility.md)）。

参加した直後に`GetPlayerUI`が失敗すると、その人には得点が出ません。出ないことがあるなら、少し待ってから`OnPlayerAdded`をもう一度呼んでください。

## 関連
- [プレイヤー単位Widgetの基底クラス](../03_UI_Presentation/PlayerWidgetLifecycle.md)
- [残り時間を画面の上に出す](CountdownHud.md)
