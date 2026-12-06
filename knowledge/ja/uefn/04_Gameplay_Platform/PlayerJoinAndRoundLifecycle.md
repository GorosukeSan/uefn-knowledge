# プレイヤー参加とラウンド境界のライフサイクル

> 要約: Playspace の取得、既存プレイヤーと途中参加者の拾い方、ラウンド開始/終了での作り直しと後始末の型。プレイヤー単位の処理を書き始めるときに最初に読む。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- `OnBeginSimulation` は suspends でなく、デバイスや Playspace の準備を待てない。ラウンドをまたいで購読や Playspace を持ち越すと、次のラウンドで古い参照・購読が残る。
- `PlayerAddedEvent` を購読する前にすでに入っていたプレイヤーは、イベントが来ないので取りこぼす。
- `OnEndSimulation` は呼ばれないケースがあり、そこに後始末を書くと UI・参加状態・VFX が次のゲームへ持ち越される。
- 参加直後は Character / `GetPlayerInput` / 所有確認などがまだ取れないことがある。

## 解決策

### 1. Playspace とプレイヤー購読は OnRoundStarted で毎回取り直す
- ここでの `OnRoundStarted` / `OnRoundEnded` は、`Entity.GetFortRoundManager[]` で取った `fort_round_manager` の `SubscribeRoundStarted`（suspends のハンドラ）/ `SubscribeRoundEnded` に登録した自前のハンドラを指す。component の標準メソッドではない。戻り値の cancelable を保持し、購読と解除を一組にする。
- `GetPlayspaceForEntity[]` は `OnRoundStarted` 内で呼ぶ。Playspace をラウンドをまたいで保持しない。
- ラウンドごとに張る購読（`PlayerAddedEvent` / `PlayerRemovedEvent` 等）は「ラウンド用 cancelable 集合」に入れ、ラウンドをまたいで保持する購読とは別集合にする。
- ラウンド中に保持も購読もしない「都度使うだけ」の処理はこの対象外。

### 2. 既存プレイヤーと途中参加者の両方を同じ関数で拾い、二重処理を防ぐ
- 「`GetPlayers()` の全員に処理」と「`PlayerAddedEvent` の購読」を、間に suspends を挟まない同じ同期ブロックで行う。「購読→走査」「走査→購読」のどちらの順でも、同期ブロック内なら隙間はできない。間に `Sleep` やデバイス探索の待ちを挟むと、その間に入った人を落とす。
- 受け側は「すでに登録済みなら何もしない」冪等にする（`[player]` map の存在確認、子 entity に同じプレイヤーの view があるか、など）。


完全なサンプル（型チェック済み・v44.00）。`OnSimulate` が round manager に登録し、ラウンド開始で購読と既存プレイヤーの走査を同じ同期ブロックで行う。cancelable は配列に入れ、解除は `for` で Cancel して配列を作り直す（配列に `Add` は無い）。
```verse
using { /Fortnite.com/Game }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# プレイヤー 1 人ぶんの状態（見張りを止める合図をここに持つ）
player_state := class:
    StopEvent:event() = event(){}

player_round_component<public> := class<final_super>(component):
    var ManagerCancelables:[]cancelable = array{}
    # ラウンドごとに張る購読（ラウンドをまたぐ購読とは別の集合）
    var RoundCancelables:[]cancelable = array{}
    var PlayerStates:[player]player_state = map{}

    # 誰が呼ぶか: OnSimulate が round manager に OnRoundStarted / OnRoundEnded を登録する
    OnSimulate<override>()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[]):
            set ManagerCancelables = array{Manager.SubscribeRoundStarted(OnRoundStarted), Manager.SubscribeRoundEnded(OnRoundEnded)}

    # OnEndSimulation は呼ばれないことがあるので、OnRoundEnded と同じ後始末を呼ぶだけにする
    OnEndSimulation<override>():void =
        OnRoundEnded()
        for (C : ManagerCancelables):
            C.Cancel()
        set ManagerCancelables = array{}
        (super:)OnEndSimulation()

    # SubscribeRoundStarted に登録したハンドラ。Playspace はここで毎回取り直す
    OnRoundStarted()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            # 購読と既存プレイヤーの走査の間に suspends を挟まない
            set RoundCancelables = array{Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded), Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)}
            for (Player : Playspace.GetPlayers()):
                OnPlayerAdded(Player)

    # ラウンド終了: 全員を退出と同じ処理に通し、購読を解除する
    OnRoundEnded():void =
        for (Player -> State : PlayerStates):
            OnPlayerRemoved(Player)
        for (C : RoundCancelables):
            C.Cancel()
        set RoundCancelables = array{}

    # 既存プレイヤーにも途中参加にも使う。2 回目は何もしない
    OnPlayerAdded(Player:player):void =
        if (PlayerStates[Player]):
            return
        State := player_state{}
        if (set PlayerStates[Player] = State) {}
        # Subscribe のハンドラは suspends にできないので spawn
        spawn{WatchPlayer(Player, State)}

    # 退出処理（ラウンド終了でも同じ関数を通す）
    OnPlayerRemoved(Player:player):void =
        if (State := PlayerStates[Player]):
            State.StopEvent.Signal()
            var Remaining:[player]player_state = map{}
            for (Other -> OtherState : PlayerStates, Other <> Player):
                if (set Remaining[Other] = OtherState) {}
            set PlayerStates = Remaining

    # プレイヤーごとに 1 本の見張り。退出の合図か IsActive が落ちたら終わる
    WatchPlayer(Player:player, State:player_state)<suspends>:void =
        race:
            State.StopEvent.Await()
            loop:
                if (Player.IsActive[]):
                    Sleep(0.5)
                else:
                    break
```
- 待ち受けループで書く場合: `for (P : GetPlayers()) AddView(P)` の後 `loop: AddView(Playspace.PlayerAddedEvent().Await())`。

### 3. ラウンド終了で「全員を退出処理に通す」
- `OnRoundEnded` で登録中の全プレイヤーに、通常の退出処理（UI を閉じる、参加者リストから外す、一時状態を消す）をそのまま流し、map を空にする。後始末の経路を退出と 1 本化できる。
- `OnEndSimulation` は呼ばれない場合に備えた fallback として、`OnRoundEnded` と同じ処理を呼ぶだけにする。
- ラウンド終了時に状態を「通知なしで消す」管理側がある場合、差分を取る側（前回集合と比較する reporter など）も前回記録をラウンドごとに捨てる。

### 4. プレイヤー単位の状態は 1 つのオブジェクトに集約し、退出で Dispose
- `[player]player_controller` のように、プレイヤーごとの状態・UI・購読（cancelable 配列）・付属 entity・`DisposedEvent` を 1 オブジェクトに集める。参加で生成と `spawn{Run()}`、退出で `Dispose()`（cancelable を一括 Cancel、`DisposedEvent.Signal`）して `RemoveKey`。
- 他の機能は `race: Controller.DisposedEvent.Await() / loop: ...` と書くだけで、退出時にプレイヤー単位のループが自動終了する。
- Scene Graph では「player_manager がプレイヤーごとに slot entity を作り、各機能はその下に view entity を作る」形も有効。機能の停止時は detach イベントを送って view に自分を消させる。同じプレイヤーの view 間は slot から SendDown するイベントでやりとりする。

### 5. プレイヤーを見張るループの型
- プレイヤーごとに 1 本のコルーチンにすれば、状態は map でなくローカル変数に置ける。
- ループ内で `Player.IsActive[]` が落ちたら break する。
- 参加直後の遅延表示などは、spawn 内で待った後に `IsActive[]` を再確認してから行う。
- 参加直後は `GetPlayerInput` が取れないことがあるので、未購読のプレイヤーには見張りのたびに取り直しを試す。
- 着地・離陸などは「直前の値と比べて変わった瞬間」だけを検出する。

### 6. 自前の全体イベントは「ラウンドごとに再送される」ことを前提にする
- ラウンド開始で既存プレイヤーに自前の参加通知（例: `player_joined_event`）を再送する設計だと、参加通知を受けて報酬・アイテムを付与する処理が二重付与になる。付与系は「このセッションで付与済みか」を別に持つ。
- 同様に、ラウンド終了で全員に自前の退出通知（例: `player_left_event`）を送る設計なら、それで「滞在時間」などを区切るとラウンドごとに数え直しになる。本当の退出は `Playspace.PlayerRemovedEvent()` で取る（→ [PlayerLeaveCleanup](PlayerLeaveCleanup.md)）。

### 7. 参加直後の初期化を 2 段に分ける（未検証: 反映と動作は見たが、順番依存が解消したかは v43.10 時点で未検証）
- 参加時に「登録」と全体への「参加した」通知を同じ瞬間に行うと、受け手（機能 A、標準 HUD の調整など）の準備より先に届くことがあった。登録はすぐ、入口への移動と通知は 1 フレーム後、の 2 段にした。
- 参加直後はキャラクターがまだ無いことがある。キャラクター前提の処理（場所の BGM、HUD）を参加時に 1 回だけ行うと、届かずに二度と鳴らない。初回スポーン後にもう一度掛け直す。

### 8. 取りこぼしは網羅しきれないので、定期の見張りで「あるべき状態」に直す（片側だけ確認（v43.12 のビルドとゲーム内の MCP 操作。実機では見ていない））
- 参加・退出の取りこぼしは、通知の経路を全部直しても残る。ラウンド中 2 秒ごとに「あるべき状態」と実状態を比べて直す見張りを足した。例: 島にいるのに未登録、登録ありで不在、HUD 未表示、キャラクターの初出現で入力 Mapping を付け直す、退出者の `[player]` の map の掃除。
- 直したときはログを残し、元の取りこぼしを探す手がかりにする。ラウンドの世代番号を持ち、ラウンドが変わったら止める。
- 未検証: 途中参加者でメニュー・OK が押せなくなる原因の候補は、入力 Mapping を「数が 0 → 1 のときだけ」付けていたため、一度付け損ねると二度と付かない点と、キャラクターが出る前に操作用 UI の土台を足したままにしていた点。周期の再 Add は入力を乱すおそれがあるので、キャラクターの出現などのきっかけでだけ行う。Mapping の付け外しの方針は [InputAndInteractionDevices](InputAndInteractionDevices.md) の 2（要確認）。
- 参加直後の状態の取りこぼしの切り分けは、読み取る側のエラーログの有無と、「同じサーバーで正常な人がいるか」で行う（→ [PlaytestVerificationAndLogging](PlaytestVerificationAndLogging.md) の 7）。

### 9. 「全員のロードが終わったら始める」は、サーバーで画面を閉じた時点を代わりにし、必ず上限を付ける（片側だけ確認（v43.10、コード読み。動作は BuildAll まで））
- v43.10 時点では、Verse からクライアントの読み込み完了（端末の準備ができた）を知る手段は見つかっていない。ロード画面をサーバーが「読み込みにかかると見積もった秒数」で出して閉じる作りなら、「全員の画面が閉じた」をロードの終わりとみなす。
- 待ちには必ず上限を付ける（例: 出した長さ + 3 秒。さらに受け手の側で 20 秒）。時間切れ・リスポーン・退出・強制移動で閉じた場合も「閉じた」と数える。ロード画面が置かれていなければすぐ進める。途中参加者のロードは待たない（開始の合図は 1 回のプレイで 1 回）。
- 待っている間も「開始前」として扱う（`IsInPreGame = 待ち中? or カウントダウン中`）。扱わないと、待ち中の退出で結果画面が出る、途中参加の判定を誤る。待っている間にプレイが終わった・次に進んだら始めない（プレイの世代番号で照合 → [01_VerseLanguage/SpawnGenerationGuard](../01_VerseLanguage/SpawnGenerationGuard.md)）。リセットでフラグを戻す。

## アンチパターン
- クライアントのロード完了を Verse から待とうとする／上限の無い待ちで開始を止める。
- `OnBeginSimulation` で Playspace を取り、ラウンドをまたいで使い続ける。
- `GetPlayers()` の走査だけで `PlayerAddedEvent` を購読しない（途中参加者が無視される）／購読だけで既存プレイヤーを走査しない。
- 後始末を `OnEndSimulation` にだけ書く。
- 参加直後に一度だけ `GetPlayerInput[]` / Character を取りに行き、失敗したら諦める。

## v43 での変更
- v43 で自前の `event(t)` / `event()` にも `Subscribe` できるようになった（戻り値は `cancelable`。`event(int)` を `listenable(int)` に代入するのも通る。ビルドで確認（v43.00））。実行時にもコールバックが呼ばれ、`Cancel()` のあとは呼ばれない（片側だけ確認（v43.00 実機））。v42 までは自前の `event` に `Subscribe` できず、`Await` のループで待つしかなかった。
- **Subscribe ハンドラから spawn する型は v43 でも必要**: digest の `subscribable(t).Subscribe(Callback:type {_(:t):void})<transacts>:cancelable` はコールバックに `<suspends>` を許さない。待ちを含む処理はハンドラの中で spawn するか、`Subscribe` ではなく `Await` のループで書く（[01_VerseLanguage/SubscriptionLifecycle](../01_VerseLanguage/SubscriptionLifecycle.md)）。

## 関連
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md)
- [PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md)
- [InputAndInteractionDevices](InputAndInteractionDevices.md)
- [PlaytestVerificationAndLogging](PlaytestVerificationAndLogging.md)
- [01_VerseLanguage/SubscriptionLifecycle](../01_VerseLanguage/SubscriptionLifecycle.md)
- [01_VerseLanguage/SpawnGenerationGuard](../01_VerseLanguage/SpawnGenerationGuard.md)
