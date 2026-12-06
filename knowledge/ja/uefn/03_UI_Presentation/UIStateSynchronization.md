# UI とゲーム状態の同期（取りこぼし・同フレームの上書き・複数要因の表示条件）

> 要約: ゲーム状態（所持コイン、進行度、参加者一覧など）を UI に正しく反映し続けるときの原則。通知は取り直しの合図にする、表示イベントを先に送る、同フレームの「戻し」には 1 フレーム遅らせて勝つ、複数要因の表示条件は 1 か所で OR 判定する。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計上の原則）

## 問題 / 背景
- 最初に値を取ってから通知の待機を始めるまでの間に変化が起きると取りこぼす。
- Widget ができる前に状態通知が届き、書き込み先が無い。
- 同じフレームの別の処理（他の受け手）が後から値や表示を「戻す」ため、自分の変更が消える。
- 複数の理由（理由 A・B・C）で同じ要素を個別に表示/非表示すると互いに解除し合う。

## 解決策

### 1. 通知は「取り直しの合図」、待機の直前に実際の値を取り直す
- 通知に載った値をそのまま表示しない。通知を受けたら正の値（ソース）を読み直して表示する。
- ループは「取り直す → 表示 → 通知を待つ」の順にし、待機の直前で必ず取り直す。
- 通知待ちはラウンド単位の race で止める。閉じている画面は通知を受けても開かない。

- 下の例は、持ち主（`coin_source`）が値と「変わった」の知らせを持ち、画面側（`coin_view`）が `Closed` の知らせと `race` で競わせる形。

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

### 2. 順序: 「表示イベント」→「状態通知」
- 先に `show_ui_event` を送り Widget を作らせてから、状態を送る。
- 入場イベント（場所に入った等）に**現在の状態を載せる**。途中の通知を取りこぼしても正しく表示される。

### 3. 同フレームの「戻し」に勝つには 1 フレーム遅らせる
- 例: 退出処理が同じフレームで標準 HUD を戻すため、同フレームで隠すと処理順次第で消される。`Sleep(0.0)` で 1 フレーム待ち、**まだ対象かを再確認してから**隠す。
- 同様の手法: インベントリ/装備通知のハンドラ内で component を付け替えない（1 フレーム待つ）、報酬付与（同じイベントの別の受け手）完了後に所持数を読む。
- 1 フレーム遅れるため一瞬見えることは許容する。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# 同フレームの「戻し」に勝つ: 1 フレーム待ち、まだ対象かを再確認してから隠す
hud_hider<public> := class:
    var HudVisible<public>:logic = true
    var IsInArea<public>:logic = true   # 場所にいる間は true。出たら false にする

    # 呼ぶ側: 退出処理のあとで spawn する
    HideAfterFrame<public>(Player:player)<suspends>:void =
        Sleep(0.0)
        if (Player.IsActive[], IsInArea = true):
            set HudVisible = false
```

### 4. 複数要因の表示条件は 1 か所で OR 判定する
- 要因ごとのフラグを集め、`RefreshVisible()` で「どれか 1 つでも隠す理由があれば隠す」を判定する。要因ごとに SetVisible を直接呼ばない。
- 「開いている UI の数」を基底で数え、「他 UI が 0 のときだけメイン HUD の入口を出す」のように条件に使う（[PlayerWidgetLifecycle](PlayerWidgetLifecycle.md) の 6）。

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

## アンチパターン
- 通知の引数をそのまま表示し、途中の通知を落とすと永久にずれる。
- 状態を先に送り、まだ無い Widget に書こうとする。
- `Sleep(0.0)` 後に再確認せず隠す（既に場所を出た人の HUD を隠す）。

## 関連
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
- [PresentationDecoupling](PresentationDecoupling.md)
