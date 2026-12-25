# 残り時間を画面の上に出す

> 要約: 「あと何秒」を全員に見せたいときに使います。分と秒を出し、残りわずかになると赤くします。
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

# 画面の上の中央に、全員へ同じ残り時間を出す
countdown_hud_component<public> := class<final_super>(component):

    @editable
    DurationMinutes<public>:float = 3.0

    # 残りがこの秒数以下になったら、赤くする
    @editable
    WarningSeconds<public>:int = 10

    ScreenMargin:float = 40.0
    TickSeconds:float = 0.1

    ClockText<localizes>(Minutes:int, Seconds:int):message = "{Minutes}:{Seconds}"
    PaddedClockText<localizes>(Minutes:int, Seconds:int):message = "{Minutes}:0{Seconds}"

    FinishedSignal:event() = event(){}

    var Labels:[player]text_block = map{}
    var Roots:[player]canvas = map{}
    var Subscriptions:[]cancelable = array{}

    # 時間切れを知らせる
    FinishedEvent<public>():listenable(tuple()) =
        FinishedSignal

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array:
                Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnSimulate<override>()<suspends>:void =
        EndTime := GetSimulationElapsedTime() + DurationMinutes * 60.0
        var ShownSeconds:int = -1
        loop:
            Remaining := Max(0.0, EndTime - GetSimulationElapsedTime())
            # 0.3 秒残っていれば「0:01」と出るように、切り上げる
            if (Seconds := Ceil[Remaining]):
                Changed := logic{Seconds <> ShownSeconds}
                set ShownSeconds = Seconds
                Refresh(Seconds, Changed)
                if (Seconds = 0):
                    FinishedSignal.Signal()
                    break
            Sleep(TickSeconds)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        for (Player -> Root : Roots, PlayerUI := GetPlayerUI[Player]):
            PlayerUI.RemoveWidget(Root)
        set Labels = map{}
        set Roots = map{}
        (super:)OnEndSimulation()

    OnPlayerRemoved(Player:player):void =
        # まだいる人に届いた場合は、片付けない
        if (Entity.GetPlayspaceForEntity[].GetPlayers().Find[Player]):
            return
        var NewLabels:[player]text_block = map{}
        for (Key -> Value : Labels, Key <> Player):
            if (set NewLabels[Key] = Value) {}
        set Labels = NewLabels
        var NewRoots:[player]canvas = map{}
        for (Key -> Value : Roots, Key <> Player):
            if (set NewRoots[Key] = Value) {}
        set Roots = NewRoots

    # 途中参加の人には作り、表示は秒が変わったときだけ書き換える
    Refresh(Seconds:int, Changed:logic):void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                if (Label := Labels[Player]):
                    if (Changed?):
                        Show(Label, Seconds)
                else:
                    AddLabel(Player, Seconds)

    AddLabel(Player:player, Seconds:int):void =
        if (PlayerUI := GetPlayerUI[Player]):
            Label := text_block:
                DefaultTextSize := 56.0
                DefaultShadowOffset := option{vector2{X := 2.0, Y := 2.0}}
                DefaultShadowOpacity := 1.0
            Show(Label, Seconds)
            Root := canvas:
                Slots := array:
                    canvas_slot:
                        Anchors := anchors{Minimum := vector2{X := 0.5, Y := 0.0}, Maximum := vector2{X := 0.5, Y := 0.0}}
                        Alignment := vector2{X := 0.5, Y := 0.0}
                        Offsets := margin{Top := ScreenMargin}
                        SizeToContent := true
                        Widget := Label
            PlayerUI.AddWidget(Root)
            if (set Labels[Player] = Label) {}
            if (set Roots[Player] = Root) {}

    Show(Label:text_block, Total:int):void =
        if (Minutes := Quotient[Total, 60], Seconds := Mod[Total, 60]):
            if (Seconds < 10):
                Label.SetText(PaddedClockText(Minutes, Seconds))
            else:
                Label.SetText(ClockText(Minutes, Seconds))
        if (Total <= WarningSeconds):
            Label.SetTextColor(NamedColors.Red)
        else:
            Label.SetTextColor(NamedColors.White)
```

## 全体の流れ
1. 開始時に終わる時刻を決め、0.1秒ごとに残りを計算します。
2. 残りを秒に切り上げ、前回と違うかを調べます。
3. `Refresh`が全員を見て、文字が無い人には作り、ある人は秒が変わったときだけ書き換えます。
4. 0になったら`FinishedEvent`で知らせてループを抜けます。

時間は「終わる時刻」の1つだけ、画面は人ごと、と分けています。誰がいつ参加しても、同じ時刻から計算した同じ数字が出ます。

## 解説
### 残りは毎回引かず、終わる時刻との差で出す
```verse
            Remaining := Max(0.0, EndTime - GetSimulationElapsedTime())
```
`Sleep`は指定の時間が過ぎた後の更新で戻るので、戻るたびに`TickSeconds`を引くと、遅れがたまります。終わる時刻を最初に固定すれば、確認の間隔が揺れても制限時間は伸びません。`Max`は、行き過ぎた分が負の表示にならないようにするためです。

### 切り上げて、秒が変わったかを値にする
```verse
            if (Seconds := Ceil[Remaining]):
                Changed := logic{Seconds <> ShownSeconds}
                set ShownSeconds = Seconds
```
`Ceil[]`は失敗する可能性がある関数なので、`if`で受けます。切り上げなので、0.3秒残っていれば`0:01`で、`0:00`は本当に終わったときだけ出ます。

`<>`は成功か失敗かで答える比較で、`logic`を返すわけではありません。`logic{}`で包むと成否を変数にでき、先に`ShownSeconds`を更新してから`Refresh`に渡せます。

### 「作る」と「書き換える」はネストにする
```verse
                if (Label := Labels[Player]):
                    if (Changed?):
                        Show(Label, Seconds)
                else:
                    AddLabel(Player, Seconds)
```
`if (Label := Labels[Player], Changed?)`とまとめてはいけません。文字がある人でも秒が変わっていなければ`else`に行き、もう1つ作ってしまいます。`else`は「文字が無い」だけに対応させる必要があります。

この形なら、途中参加の人は秒が変わっていなくても次の確認で文字が出ます。

### 秒の0埋めは、messageを2つ用意する
```verse
        if (Minutes := Quotient[Total, 60], Seconds := Mod[Total, 60]):
            if (Seconds < 10):
                Label.SetText(PaddedClockText(Minutes, Seconds))
```
`Quotient`と`Mod`はどちらも`<decides>`なので、角かっこで呼んで条件に並べます。分と秒の両方がそろって初めて書けるので、1つの条件にしています。10秒未満かどうかは混ぜません。`else`の側でも分と秒を使うので、内側に分けます。

10秒未満は、0を足した別の`message`を使います。数字を文字列にしてつなぐのではなく、文の形ごとに分けておくと翻訳の対象のままです（[localizes](../../verse-language/localizes.md)）。色を変える`if`は外に置いてあり、文字の書き方とは別に決まります。

### 時間切れは、listenableで1回だけ知らせる
```verse
    FinishedEvent<public>():listenable(tuple()) =
        FinishedSignal
```
値の無い`event()`は、`listenable(tuple())`として公開できます。外側のコードは待つかサブスクライブするだけで、勝手に時間切れを知らせることはできません。

`Signal`はためておかれないので、待つ側は時間切れより前に待ち始めてください（[eventとtaskの意味](../01_VerseLanguage/EventAndTaskSemantics.md)）。直後の`break`で、2回目の通知は出ません。

### 画面の片付けは、componentの終了で行う
```verse
        for (Player -> Root : Roots, PlayerUI := GetPlayerUI[Player]):
            PlayerUI.RemoveWidget(Root)
```
`OnSimulate`のループはcomponentと一緒に止まりますが、追加した部品とサブスクライブは残るので、`OnEndSimulation`で外します。抜けた人は`PlayerRemovedEvent`でmapを作り直して外しておきます。

## 置き方
1. entityを作り、`countdown_hud_component`を付けます。
2. `DurationMinutes`に制限時間を分で入れます。
3. `WarningSeconds`に、赤くし始める秒数を入れます。
4. 時間切れの処理は、別のcomponentから`FinishedEvent`を待って作ります。

## 「こうしたい」のとき
### 時間を足せるようにしたい
```verse
# EndTime を class の変数にして、OnSimulate の最初で set する
    var EndTime:float = 0.0

    AddSeconds<public>(Seconds:float):void =
        set EndTime += Seconds
```
`OnSimulate`の`EndTime :=`を`set EndTime =`に変えてください。アイテムを取ったら10秒足す、といった使い方ができます。`0:00`になったあとに足しても、数え直しは始まりません。

### 残りわずかのときは大きくしたい
```verse
# Show の色を変えている if を差し替える
        if (Total <= WarningSeconds):
            Label.SetTextColor(NamedColors.Red)
            Label.SetTextSize(80.0)
        else:
            Label.SetTextColor(NamedColors.White)
            Label.SetTextSize(56.0)
```
赤くするのと一緒に文字を大きくします。

## 気をつけること
このcomponentは、シミュレーションが始まるとすぐ数え始めます。ロビーがある場合は、開始の合図を受けてから数える形にしてください。

時間切れのあとは`0:00`の表示が残り、後から参加した人には出ません。

## 関連
- [UIの文言とローカライズ](../03_UI_Presentation/UITextLocalization.md)
- [プレイヤーごとの得点を画面に出す](ScoreHud.md)
