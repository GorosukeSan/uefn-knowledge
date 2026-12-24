# UI とゲーム状態の同期（取りこぼし・同フレームの上書き・複数要因の表示条件）

> 要約: コインや進行度の表示がたまにずれる、隠したはずのUIがまた出る、というときのための、ゲーム状態をUIに反映し続ける考え方を紹介します。
> 対象: UEFN v43.00

## ずれが起きる原因

所持コイン、進行度、参加者一覧などをUIに出していると、気づかないうちに表示がずれることがあります。原因はだいたい次の4つです。

- 最初に値を取ってから通知を待ち始めるまでの間に変化が起きて、取りこぼす
- Widgetができる前に状態の通知が届いて、書き込み先が無い
- 同じフレームの別の処理が、後から値や表示を戻して、自分の変更が消える
- 複数の理由で同じ要素を別々に表示/非表示して、互いに解除し合う

順番に見ていきましょう。
## 対処

### 1. 通知は「取り直しの合図」、待機の直前に実際の値を取り直す

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# 状態の持ち主: 値と「変わった」の知らせを持つ（知らせは取り直しの合図で、値は載せない）
coin_source<public> := class:
    var Coins<public>:int = 0
    Changed<public>:event() = event(){}
    Closed<public>:event() = event(){}

    Add<public>(Amount:int):void =
        set Coins += Amount
        Changed.Signal()

    # 呼ぶ側: 画面を閉じるときに呼ぶ（Watch がこの知らせで終わる）
    Close<public>():void =
        Closed.Signal()

CoinMessage<localizes>(Amount:int):message = "Coins: {Amount}"
CoinsNone<localizes>:message = "Coins: 0"

# 画面側: 取り直す → 表示 → 通知を待つ。閉じた知らせと race で競わせる
coin_view<public> := class:
    var Text<public>:message = CoinsNone

    # 呼ぶ側: 画面を開いたときに spawn する。Closed が来たらこのラウンドは終わる
    Watch<public>(Source:coin_source)<suspends>:void =
        race:
            Source.Closed.Await()
            loop:
                set Text = CoinMessage(Source.Coins)   # 毎回、持ち主から取り直す
                Source.Changed.Await()                 # 知らせの中身は使わない
```

持ち主のcoin_sourceが値と「変わった」の知らせを持っていて、画面側のcoin_viewがそれを待っています。大事なのは、通知に載った値をそのまま表示しないことです。通知を受けたら、大元の値を読み直して表示します。

ループは「取り直す → 表示 → 通知を待つ」の順にして、待機の直前で必ず取り直します。通知をそのまま表示していると、途中の通知を1つ落としただけで、表示がずれたままになります。

通知待ちは、ラウンド単位の`race`で止めます。例ではClosedの知らせと競わせているので、閉じている画面は通知を受けても開きません。

### 2. 順序: 「表示イベント」→「状態通知」

先に`show_ui_event`を送ってWidgetを作らせてから、状態を送ります。順番が逆だと、まだ無いWidgetに書くことになります。

場所に入ったときなどの入場イベントには、現在の状態も載せてあげましょう。途中の通知を取りこぼしていても、正しく表示されます。

### 3. 同フレームの「戻し」に勝つには1フレーム遅らせる

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# 同フレームの「戻し」に勝つ: 1 フレーム待ち、まだ対象かを再確認してから隠す
hud_hider<public> := class:
    var HudVisible<public>:logic = true
    var IsInArea<public>:logic = true   # 場所にいる間は true。出たら false にする

    # 呼ぶ側: 退出処理のあとで spawn する
    HideAfterFrame<public>(Playspace:fort_playspace, Player:player)<suspends>:void =
        Sleep(0.0)
        if (Playspace.GetPlayers().Find[Player], IsInArea = true):
            set HudVisible = false
```

たとえば、退出処理が同じフレームで標準HUDを戻している場合、同じフレームで隠しても、処理の順番次第で消されてしまいます。そこで`Sleep(0.0)`で1フレーム待ち、まだ対象かをもう一度確認してから隠します。確認を省くと、すでに場所を出た人のHUDまで隠れます。

インベントリや装備の通知ハンドラの中でcomponentを付け替えない（1フレーム待つ）、報酬付与（同じイベントの別の受け手）が終わってから所持数を読む、といった場面でも同じ考え方が使えます。1フレーム遅れるので、一瞬見えるのは許容します。

### 4. 複数要因の表示条件は1か所でOR判定する

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# 複数要因の表示条件は 1 か所で OR 判定する
hud_visibility<public> := class:
    var ReasonA<public>:logic = false
    var ReasonB<public>:logic = false
    var ReasonC<public>:logic = false
    var Visible<public>:logic = true

    # 呼ぶ側: 各要因の開始・終了のハンドラ。フラグだけ書き換えて、表示は RefreshVisible に任せる
    SetReasonB<public>(Value:logic):void =
        set ReasonB = Value
        RefreshVisible()

    SetReasonA<public>(Value:logic):void =
        set ReasonA = Value
        RefreshVisible()

    # どれか 1 つでも隠す理由があれば隠す
    RefreshVisible():void =
        if (ReasonA = true or ReasonB = true or ReasonC = true):
            set Visible = false
        else:
            set Visible = true
```

要因ごとのフラグを集めておいて、`RefreshVisible()`で「どれか1つでも隠す理由があれば隠す」と判定します。要因ごとに直接SetVisibleを呼ぶと、ある理由が終わったときに、まだ隠したい別の理由まで解除されます。

「開いているUIの数」を基底で数えておくと、「他のUIが0のときだけメインHUDの入口を出す」のような条件にも使えます（[PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)の6）。

## 関連
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
- [PresentationDecoupling](PresentationDecoupling.md)
