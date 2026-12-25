# 進み具合をバーで出す

> 要約: 収集や占領などの「あとどれくらい」を見せたいときに使います。画面の下にバーと割合を出します。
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

# 1 人分のバー
progress_bar_view := class:
    Fill:color_block
    Label:text_block
    Root:canvas
    # 今出している割合。同じ値なら書き換えない
    var Shown:float = -1.0

# 画面の下に、進み具合のバーを出す
progress_bar_hud_component<public> := class<final_super>(component):

    # 見本の動き: この秒数で満タンになる
    @editable
    FillSeconds<public>:float = 30.0

    BarWidth:float = 600.0
    BarHeight:float = 32.0
    ScreenMargin:float = 160.0
    TickSeconds:float = 0.1

    PercentText<localizes>(Percent:int):message = "{Percent}%"

    var Views:[player]progress_bar_view = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array:
                Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnSimulate<override>()<suspends>:void =
        StartTime := GetSimulationElapsedTime()
        # 0 で割らないように、下限を付ける
        Duration := Max(FillSeconds, TickSeconds)
        loop:
            Ratio := (GetSimulationElapsedTime() - StartTime) / Duration
            if (Playspace := Entity.GetPlayspaceForEntity[]):
                for (Player : Playspace.GetPlayers()):
                    SetProgress(Player, Ratio)
            Sleep(TickSeconds)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        for (Player -> View : Views, PlayerUI := GetPlayerUI[Player]):
            PlayerUI.RemoveWidget(View.Root)
        set Views = map{}
        (super:)OnEndSimulation()

    OnPlayerRemoved(Player:player):void =
        # まだいる人に届いた場合は、片付けない
        if (Entity.GetPlayspaceForEntity[].GetPlayers().Find[Player]):
            return
        var NewViews:[player]progress_bar_view = map{}
        for (Key -> Value : Views, Key <> Player):
            if (set NewViews[Key] = Value) {}
        set Views = NewViews

    # 0.0 が空、1.0 が満タン
    SetProgress<public>(Player:player, Ratio:float):void =
        if (not Views[Player]):
            AddView(Player)
        Clamped := Clamp(Ratio, 0.0, 1.0)
        if (View := Views[Player], Clamped <> View.Shown):
            set View.Shown = Clamped
            View.Fill.SetDesiredSize(vector2{X := BarWidth * Clamped, Y := BarHeight})
            # 小数の誤差で 29% が 28% にならないように、少しだけ足して切り捨てる
            if (Percent := Floor[Clamped * 100.0 + 0.001]):
                View.Label.SetText(PercentText(Percent))

    AddView(Player:player):void =
        if (PlayerUI := GetPlayerUI[Player]):
            View := MakeView()
            PlayerUI.AddWidget(View.Root)
            if (set Views[Player] = View) {}

    MakeView():progress_bar_view =
        Fill := color_block:
            DefaultColor := NamedColors.Gold
            DefaultDesiredSize := vector2{X := 0.0, Y := BarHeight}
        Label := text_block:
            DefaultTextColor := NamedColors.White
            DefaultTextSize := 22.0
            DefaultShadowOffset := option{vector2{X := 2.0, Y := 2.0}}
            DefaultShadowOpacity := 1.0
        Root := canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.5, Y := 1.0}, Maximum := vector2{X := 0.5, Y := 1.0}}
                    Alignment := vector2{X := 0.5, Y := 1.0}
                    Offsets := margin{Top := -ScreenMargin}
                    SizeToContent := true
                    Widget := overlay:
                        Slots := array:
                            overlay_slot:
                                Widget := color_block:
                                    DefaultColor := NamedColors.Black
                                    DefaultOpacity := 0.6
                                    DefaultDesiredSize := vector2{X := BarWidth, Y := BarHeight}
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Left
                                Widget := Fill
                            overlay_slot:
                                Widget := Label
        progress_bar_view{Fill := Fill, Label := Label, Root := Root}
```

## 全体の流れ
1. 外から`SetProgress(Player, Ratio)`を呼びます。その人のバーが無ければ作ります。
2. 値を0.0〜1.0に収め、前と違うときだけ幅と割合の文字を書き換えます。
3. `OnSimulate`は、時間で満タンになる見本として`SetProgress`を呼びます。
4. 抜けた人の分はmapから外し、終了時は部品を画面から外します。

「何の進み具合か」と「どう描くか」を分けています。収集でも占領でも、割合にして渡せば同じバーが使えます。見本の`OnSimulate`を消しても、表示の部分はそのまま残ります。

## 解説
### 1人分の部品と状態を、1つのclassにする
```verse
progress_bar_view := class:
    Fill:color_block
    Label:text_block
    Root:canvas
    # 今出している割合。同じ値なら書き換えない
    var Shown:float = -1.0
```
書き換える部品、外す部品、今の値は、作るときも消すときも一緒です。mapを3つに分けると、消すときも3つになります。classは参照なので、mapから取り出して`set View.Shown`すれば、入れ直さなくても中身が変わります（[class](../../verse-language/class.md)）。

`-1.0`は、範囲に収めた値とは一致しないので、最初の1回が必ず描かれます。

### 「無ければ作る」と「描く」は、ifを2つに分ける
```verse
        if (not Views[Player]):
            AddView(Player)
```
1つ目で作り、続く`if (View := Views[Player], …)`が、新しい人も前からいる人も同じ形で描きます。`else`で分けると、作った直後の値を入れる処理を別に書くことになります。画面のUIを取得できずに作れなかった場合は、次の条件で失敗して何もしません。

### 描く条件は、1つにまとめる
```verse
        Clamped := Clamp(Ratio, 0.0, 1.0)
        if (View := Views[Player], Clamped <> View.Shown):
```
バーが無い場合も、値が同じ場合も、何もしないことに変わりはないので、並べています。同じ値を飛ばすので、毎回呼んでも画面の書き換えは増えません。

### 割合の文字は、内側のifにする
```verse
            set View.Shown = Clamped
            View.Fill.SetDesiredSize(vector2{X := BarWidth * Clamped, Y := BarHeight})
```
この下の`Floor[]`は失敗する可能性がある関数なので、`if`が要ります。これを外側の条件に加えると、`Shown`の更新や幅の変更もその条件を通った後になり、文字が作れないときはバーまで動かなくなります。バーは先に動かし、文字だけを内側の条件にしています。

`0.001`を足すのは、`0.29 * 100.0`のような計算が29にわずかに届かず、28に切り捨てられるのを防ぐためです。切り捨てなので、99.9%の時点ではまだ100%と出ません。

### 時間からの割合は、0で割らない形にする
```verse
        Duration := Max(FillSeconds, TickSeconds)
        loop:
            Ratio := (GetSimulationElapsedTime() - StartTime) / Duration
```
`FillSeconds`はエディタで0にできます。floatの0除算は失敗せず、無限大やNaNになって後の計算に流れるので、下限を付けています。1.0を超える分は`SetProgress`の`Clamp`が収めるので、呼ぶ側で範囲に収める必要はありません。

### 片付けは、画面のUIを取得できる人だけ外してからmapを空にする
```verse
        for (Player -> View : Views, PlayerUI := GetPlayerUI[Player]):
            PlayerUI.RemoveWidget(View.Root)
```
外すのは`Root`だけです。中の`Fill`と`Label`は`Root`の子なので、一緒に画面から消えます。退出した人は`PlayerRemovedEvent`でmapから外します。1つのclassにまとめてあるので、作り直すmapも1つで済みます（[map](../../verse-language/map.md)）。

## 置き方
1. entityを作り、`progress_bar_hud_component`を付けます。
2. `FillSeconds`に、見本のバーが満タンになる秒数を入れます。
3. 自分の進み具合を出す場合は、`OnSimulate`を消して`SetProgress`を呼びます。

## 「こうしたい」のとき
### 集めた数を出したい
```verse
# class に足す。OnSimulate は消し、拾うたびに呼ぶ
    ShowCollected<public>(Player:player, Collected:int, Goal:int):void =
        if (Goal > 0):
            SetProgress(Player, (Collected * 1.0) / (Goal * 1.0))
```
整数どうしの割り算にしないために、`1.0`を掛けて`float`にしています。

### 満タンになったら色を変えたい
```verse
# SetProgress の SetDesiredSize の下に足す
            if (Clamped >= 1.0):
                View.Fill.SetColor(NamedColors.Green)
            else:
                View.Fill.SetColor(NamedColors.Gold)
```
満タンが一目で分かります。減ることもあるバーのために、戻す側も書いています。

## 気をつけること
見本は満タンになるまで0.1秒ごとに書き換えます。自分で使うときは、値が変わったときに呼んでください（[UIの状態の同期](../03_UI_Presentation/UIStateSynchronization.md)）。

バーは、その人に最初に`SetProgress`を呼んだときに作られます。`OnSimulate`を消した場合は、途中から入った人にも今の値で1回呼んでください。呼ぶまでバーが出ません。

バーの幅はピクセルの固定値です。モバイルの画面でも読めるか確かめてください。

## 関連
- [UIの状態の同期](../03_UI_Presentation/UIStateSynchronization.md)
- [残り時間を画面の上に出す](CountdownHud.md)
