# Verse から UMG アニメを再生する（View Binding の Condition）

> 要約: VerseからWBPのアニメーションを再生したいのに方法が分からない、Conditionを作ったのに再生されない、というときの作り方と原因をまとめます。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（項目ごとの内訳は「確認したこと」）

## アニメを名前で再生するAPIは無い

カットイン、押下の演出、カードの出入りなどを、Verseから再生したい場面が出てくるはずです。ただ、Verseのwidget APIでできるのは、VisibilityやEnabled、親の取得くらいです。UMGアニメを名前で再生するAPIは、v43.12時点ではありません。

そこで、Verseフィールドの値が変わったことを、View BindingのConditionで拾って再生します。

### 1. intフィールド + View BindingのCondition（More Than 0）

WBPにintのVerseフィールド（例: `PlayInTrigger`）を作り、View Bindingsの+Add Conditionで「More Than 0」→ Queue Play Animationにします。

```verse
# 断片
ShowCutIn(PlayerUI:player_ui)<suspends>:void =
    W := W_CutIn{}
    PlayerUI.AddWidget(W, player_ui_slot{ZOrder := 1000, InputMode := ui_input_mode.None})
    defer:
        PlayerUI.RemoveWidget(W)
    Sleep(0.1)                 # 追加直後の変更は初期値扱いで Condition が発火しない
    set W.PlayInTrigger = 1
    Sleep(CutInSeconds)
```

`PlayerUI`は`GetPlayerUI[Player]`、`CutInSeconds`は`@editable`の`float`で、呼ぶ側は`spawn{ShowCutIn(PlayerUI)}`です。`W_CutIn`はWBPから作られる型なので、型チェックはできていません。

Conditionを`Equal 0`のような一致条件にすると、値が1, 2, 3…と増えていくので一度も成立しません。

#### 初回だけ再生する場合 / 繰り返し再生する場合

初回だけなら、先ほどのShowCutInのように毎回Widgetを作って、`PlayInTrigger`を0から1にします。Conditionは「More Than 0」で大丈夫です。

同じWidgetで繰り返し再生する場合は、値を1と2で交互に書いて、Conditionは「=1」「=2」のそれぞれで再生します（節6）。

```verse
# 断片: 繰り返し再生。Flip は呼ぶ側が持つ `var Flip:int = 1`、W は表示中の WBP
PlayAgain():void =
    set Flip = if (Flip = 1) then 2 else 1
    set W.PlayInTrigger = Flip
```

### 2. Widget追加直後の値変更は待ってから

`AddWidget`の直後に値を変えると、初期値として扱われてConditionが発火しないことがあります。0.1秒待ってから書いてください。この0.1秒は経験上の値で、念のための保険です。

### 3. ConditionのbCompileを確認する

新しく作ったConditionが`bCompile = false`になっていて、再生されなかったことがあります。この状態だとエディタに表示されるだけで、実行時にはコンパイルされません。再生されないときは、まずここを見てみましょう。

### 4. 終了状態と後始末

UMGアニメは、終了時の値がそのまま残ります。再利用する枠は、「戻し用アニメ」で初期化してから使ってください。

消すアニメは、見えない状態で終わるように作ります。アニメが終わってからWidgetを外せば、外した瞬間のチラつきを防げます。アニメの途中でRemoveWidgetすると、途切れた見た目になってしまいます。

子ウィジェットの並べ替えは、v43.12時点ではVerseからできません。リストを詰めたい場合は、中身（フィールドの値）を書き写して詰めます。

### 5. 隠れた（Collapsedな）ウィジェットでは戻しのアニメが効かず、値が戻らないことがある

原因はまだ確定していません。
「クリア演出 → 枠が空く（Collapsed）→ 次のカードが同じ枠に入る」という流れで、次のカードが不透明度0のまま見えなくなりました。戻しはConditionのアニメで予約する作りでした。PCで起きなかった理由は分かっていません。

対策の方向としては、表示した後に予約する順にする、枠をCollapsedにせず空表示にする、戻しをアニメではなく値（RenderOpacityなど）のバインドで行う、といった形が考えられます。どれもまだ試していません。

### 6. Conditionの落とし穴: `UserWidget.PlaySound`は使えない・アニメ重なりはStopを足し、合図は1 / 2の交互

`UserWidget.PlaySound`は、MCPではConditionの実行先に作れても、コンパイルで「条件を生成できませんでした」（日本語表示のエディタでの文言）になります。SEはAudio Playerで鳴らしましょう。

アニメが重なると、クリア演出1.5秒の最中に次のカードへ差し替わって、透明が残ることがあります。`QueueStopAnimation`を同じ合図のConditionに足して、`bRestoreState`をfalseにし、「止める → リセットのアニメが初期の見た目を書く」という形にそろえます。

再生の合図は+1ではなく、1 / 2の交互にして、Conditionで「=1」「=2」を拾います。節1の「Equalだと成立しない」は値が増え続ける場合の話なので、交互にするなら一致条件で大丈夫です。

Verse側は演出の長さに0.1秒の余裕を持たせて入れ替え、入れ替えの合図は1枠1回にして、次のフレームでまとめて出します。Conditionを足した直後のintの変更は拾わないことがあるので、ここでも0.1秒待ってから値を上げます。

Conditionでパッドのフォーカスを移す方法は、[GamepadFocusNavigation](GamepadFocusNavigation.md)の7にあります。

## やってしまいがちなこと

- Conditionを「Equal 1」にしたままカウンタを増やし続けると、再生されません
- AddWidgetと同じフレームで、トリガーの値を書かないでください
- アニメの途中でRemoveWidgetするのは避けましょう

## 確認したこと
- 片側だけ確認（v43.10、実機のみ）: 節6の内容。
- 未検証: 節2の0.1秒は経験上の値です。
- 未検証: 節5は原因が確定しておらず、対策も試していません。

## 関連
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [GamepadFocusNavigation](GamepadFocusNavigation.md)
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md)
