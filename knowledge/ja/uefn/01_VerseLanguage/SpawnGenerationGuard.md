# spawn した遅延処理を世代番号で無効化する

> 要約: 「N 秒後に閉じる」「着地したら固める」のような spawn した遅延処理は、待っている間に状態が変わる（再表示・退出→再入場）と、古い処理が新しい状態を壊す。開始のたびに世代番号を進め、起床時に一致するときだけ実行する。spawn を取り消す仕組みが要らない。
> 対象: UEFN v43.00 ／ 確かさ: 確認済み（v43.00）

## 問題 / 背景
- `spawn{}` には取り消し用のハンドルを持たせにくい。Show → Hide → Show と続いたとき、最初の Show の「3秒後に閉じる」が2回目の表示を閉じてしまう。
- 退出→再入場の間に旧処理が新しい利用者を操作する、復元途中に次の入退場が来て二重に処理される、などが実際のプロジェクトで繰り返し発生した。
- イベントハンドラ・`OnReceive` は `<suspends>` でないので待てず、時間のかかる処理は spawn するしかない。

## 解決策

### 1. 世代番号（Serial）パターン
用途: 自動クローズ、猶予時間、最後の1回だけ適用（連続要求のデバウンス）、追従ループの停止、期限切れの削除、復元処理の中断。

#### 1 つだけ持つ場合
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 「最後に当たってから 3 秒間は無敵」を数える
grace_timer<public> := class:                    # module 直下に var は置けない（3502）ので class に持たせる
    GraceSeconds<public>:float = 3.0
    var Serial<private>:int = 0
    var GraceActive<private>:logic = false

    # 即時の文脈から呼べる。待っている古い処理は、起きたときに Serial が違うので何もしない
    StartGrace<public>():void =
        set Serial += 1
        set GraceActive = true
        spawn{EndGraceLater(Serial)}

    IsInGrace<public>()<transacts><decides>:void =
        GraceActive?

    EndGraceLater(MySerial:int)<suspends>:void =
        Sleep(GraceSeconds)
        if (MySerial = Serial):          # 待っている間に新しい要求が来ていたら何もしない
            set GraceActive = false

# 呼ぶ側の例: ダメージ処理から使う
damage_guard_component<public> := class<final_super>(component):
    Grace<private>:grace_timer = grace_timer{}

    # ダメージを与える側が呼ぶ。戻り値が false ならダメージを無効にする
    TryAcceptDamage<public>():logic =
        if (Grace.IsInGrace[]):
            false
        else:
            Grace.StartGrace()
            true
```
（型チェック済み・v44.00）

#### プレイヤーごとに持つ場合
`[player]` の map に世代番号を持つ。世代番号と状態は一緒に増減するので、1 つの struct にまとめる。
```verse
using { /Verse.org/Simulation }

# 世代番号と状態は一緒に増減するので 1 つの struct にまとめる
grace_entry<public> := struct:
    Serial<public>:int = 0
    Active<public>:logic = false

player_grace_timer<public> := class:
    GraceSeconds<public>:float = 3.0
    var Entries<private>:[player]grace_entry = map{}

    StartGrace<public>(Player:player):void =
        NewSerial := (if (Entry := Entries[Player]) then Entry.Serial else 0) + 1
        if (set Entries[Player] = grace_entry{Serial := NewSerial, Active := true}) {}
        spawn{EndGraceLater(Player, NewSerial)}

    IsInGrace<public>(Player:player)<transacts><decides>:void =
        Entries[Player].Active?

    EndGraceLater(Player:player, MySerial:int)<suspends>:void =
        Sleep(GraceSeconds)
        # そのプレイヤーの世代が変わっていなければ終える
        if (Entry := Entries[Player], Entry.Serial = MySerial):
            if (set Entries[Player] = grace_entry{Serial := MySerial, Active := false}) {}
```
（型チェック済み・v44.00）
- 呼ぶ側は 1 つだけ持つ場合と同じで、`Grace.IsInGrace[Player]` で判定してから `Grace.StartGrace(Player)` を呼ぶ。

### 2. インスタンス同一性で判定する
プレイヤーごとの状態を `<unique>` クラス1つにまとめ、spawn 時に受け取ったインスタンスと現在のインスタンスが同一か（`=`）を確かめる。プレイヤーごとの複数 map を1クラスにまとめ、`Dispose` で一括片付けすると漏れが減る。

### 3. 非 suspends ハンドラからの spawn は多重起動フラグ + defer
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

effect_button_device<public> := class(creative_device):
    @editable
    Button<public>:button_device = button_device{}

    var Busy<private>:logic = false
    var Subscription<private>:?cancelable = false

    OnBegin<override>()<suspends>:void =
        set Subscription = option{Button.InteractedWithEvent.Subscribe(OnTriggered)}

    OnEnd<override>():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false

    # Subscribe のコールバックは <suspends> ではないので、待つ処理は spawn する
    OnTriggered(Agent:agent):void =
        if (not Busy?):
            spawn{RunEffect(Agent)}    # spawn 先は最初の待機まで同期で走るので、戻る前に Busy が立つ（4）

    RunEffect(Agent:agent)<suspends>:void =
        set Busy = true
        defer:
            set Busy = false             # どの経路で抜けても戻る（race の枝として呼ぶ場合は DeferCleanup の 4）
        PlayEffect(Agent)

    PlayEffect(Agent:agent)<suspends>:void =
        Sleep(2.0)
```
（型チェック済み・v44.00）
`BuyOffer` のように画面が閉じるまで返らない API も、選択ごとに spawn し、同じプレイヤーの処理中は受け付けない。

### 4. spawn の実行タイミング: 最初の待機までは同期、その後の順序には依存しない
- spawn の本体は、最初の中断点（`Sleep`、`Await`、suspends 関数の待ち）まで**その場で**実行され、それから呼び出し元に戻る（公式ドキュメント）。確認済み（v43.00）: 実行順は「spawn の中（中断前）→ 呼び出し元 → spawn の中（Sleep の後）」だった。待機しない処理なら spawn の直後に結果が見え、待機する処理なら見えない。
- 「spawn した処理が呼び出し元より遅れて走る（同じ通知の他の受け手が先に処理する）」と見えるのは、spawn した処理の最初の待機より後の部分、または通知の受け手の処理順によるものと考えられる。
- 「初回かどうか」のような順序が大事な判定は、spawn する側ではなく呼ばれる側の関数の中に置く。spawn の直後の値に依存するコードは、spawn 先に待機を1つ足しただけで壊れるので避ける。
- spawn した処理から結果を返したいときは、`var` を1つ持つ小さなクラス（結果箱）を引数で渡し、spawn 先で `set` する。クラスは参照型なので呼び出し元から見える（構造体では見えない）。

### 5. 公式ドキュメントによる補足
- （公式ドキュメント）spawn の本体は `<suspends>` の呼び出しでなければならない。`<decides>` 関数を直接 spawn すると 3511 と 3538。失敗は suspends のラッパーの中で処理する。
- （公式ドキュメント）spawn の中には `return` を書けない（3551）。
- spawn したタスクの中の `Err()` については、公式ドキュメントは「タスクだけが終わる」、v43 digest は「Verse ランタイムを止める」と書いていて食い違う（要確認 → [OutcomeTypes](OutcomeTypes.md) の 5）。タスクだけが止まると考えて `Err` で抜けない。
- 実行時エラー（オーバーフローなど）が起きた後に、待機中の spawn したタスクや defer が動く前提にしない（未検証）。
- spawn した task をユーザーのコードから直接キャンセルすることはできない。v43.00 の `task.Cancel` は `<epic_internal>` で、呼ぶと 3593 になる（ビルドで確認（v43.00））。取り消しは世代番号か、spawn 先で停止 event と race させる方法で行う（→ [RaceSyncBranch](RaceSyncBranch.md)）。

### 6. spawn したタスクは owner が消えても動き続ける（片側だけ確認（v43.00〜v43.12））
- 実行時エラーの共通原因: spawn した非同期処理が、component や entity の破棄後も走り続けて破棄済みのものに触る（寿命で消える演出の縮小、飛行の追跡、デバッグ画面の再描画ループなど）。component 自身の終了（`OnSimulate` の中・`IsInScene`）と連動して止める判定を持たせる。
- 中断されうる `suspends` は引数に渡せないので、小さなラッパーメソッドで包む。シーンに出入りする entity は「終了済み」のフラグを開始時にリセットする。

### 7. 「起きない」対策だけでなく、定期的な見張りで「起きた後」を自己修復する（片側だけ確認（v43.00〜v43.12。ビルドとセッションでの動作確認のみ））
- 参加・退出の取りこぼしは網羅しきれない。ラウンド中に 2 秒ごとなどに「あるべき状態」と比べて直す: 島にいるのに未登録、登録はあるのに不在、HUD 未表示、キャラ再出現時の入力設定の付け直し、退出者の `[player]` map の掃除。直したらログを残し、元の取りこぼしを探す手がかりにする。ラウンドの世代番号（1）で止める。

## アンチパターン
- spawn した遅延処理が、起床時に「まだ自分の出番か」を確認しない。
- 多重起動フラグを手で戻す（例外的な経路で戻し忘れる。defer を使う）。

## 関連
- [OutcomeTypes](OutcomeTypes.md)
- [RaceSyncBranch](RaceSyncBranch.md)
- [EventAndTaskSemantics](EventAndTaskSemantics.md)
