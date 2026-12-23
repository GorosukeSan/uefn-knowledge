# プレイヤー参加とラウンド境界のライフサイクル

> 要約: 最初からいたプレイヤーを取りこぼす、次のラウンドに古い購読が残る。そんなときの、参加の拾い方とラウンドごとの作り直し・後始末の書き方です。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## ここでつまずきやすい

プレイヤー単位の処理を書き始めると、最初にぶつかるのが「いつ取るか」と「いつ片付けるか」です。OnBeginSimulationはsuspendsではないので、デバイスやPlayspaceの準備を待てません。

PlayerAddedEventは、購読する前にすでに入っていたプレイヤーの分は来ません。また、OnEndSimulationは呼ばれないケースがあります。そこだけに後始末を書くと、UIや参加状態、VFXが次のゲームへ持ち越されます。

参加した直後は、CharacterやGetPlayerInput、所有確認などがまだ取れないこともあります。

### 1. Playspaceとプレイヤー購読はOnRoundStartedで毎回取り直す

ここでのOnRoundStartedとOnRoundEndedは、自分で書くハンドラのことで、componentの標準メソッドではありません。登録先は、`Entity.GetFortRoundManager[]`で取ったfort_round_managerです。SubscribeRoundStarted（suspendsのハンドラ）とSubscribeRoundEndedに登録します。戻り値のcancelableは持っておいて、購読と解除を一組にします。

`GetPlayspaceForEntity[]`はOnRoundStartedの中で呼びます。Playspaceをラウンドをまたいで持ち続けないようにしてください。

PlayerAddedEventやPlayerRemovedEventのようなラウンドごとの購読は、「ラウンド用cancelable集合」に入れます。ラウンドをまたいで持つ購読とは別の集合にしておきます。ラウンド中に保持も購読もせず、その都度使うだけの処理は気にしなくて大丈夫です。

### 2. 既存プレイヤーと途中参加者の両方を同じ関数で拾い、二重処理を防ぐ

`GetPlayers()`の全員への処理と、PlayerAddedEventの購読は、間にsuspendsを挟まない同じ同期ブロックで行います。同期ブロック内なら、購読と走査のどちらが先でも隙間はできません。間にSleepやデバイス探索の待ちを挟むと、その間に入った人を落としてしまいます。

受け側は「すでに登録済みなら何もしない」という冪等な作りにします。`[player]`のmapにあるか、子entityに同じプレイヤーのviewがあるか、などで確認します。

（型チェック済み・v44.00）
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

OnSimulateがround managerに登録して、ラウンド開始で購読と既存プレイヤーの走査をまとめて行うサンプルです。2回目のOnPlayerAddedは何もせずに帰るので、同じ人が2回処理されることはありません。

cancelableは配列に入れておき、解除は`for`でCancelしてから配列を作り直します（配列にAddはありません）。待ち受けループで書きたい場合は、`for (P : GetPlayers()) AddView(P)`の後に`loop: AddView(Playspace.PlayerAddedEvent().Await())`と書きます。

### 3. ラウンド終了で「全員を退出処理に通す」

OnRoundEndedでは、登録中の全員を普段の退出処理にそのまま流して、mapを空にします。UIを閉じる、参加者リストから外す、一時状態を消す、といった後始末が退出と同じ1本の経路にまとまります。

OnEndSimulationは、呼ばれない場合に備えた予備（fallback）です。OnRoundEndedと同じ処理を呼ぶだけにしておきます。

もし、ラウンド終了時に状態を通知なしで消す管理側がある場合は、差分を取る側も気を付けます。前回の集合と比べるreporterなどは、前回の記録をラウンドごとに捨ててください。

### 4. プレイヤー単位の状態は1つのオブジェクトに集約し、退出でDispose

`[player]player_controller`のように、状態、UI、購読（cancelable配列）、付属entity、DisposedEventを1つのオブジェクトに集めます。参加で生成して`spawn{Run()}`し、退出で`Dispose()`してからRemoveKeyします。`Dispose()`の中では、cancelableをまとめてCancelし、`DisposedEvent.Signal`を呼びます。

こうしておくと、他の機能は`race: Controller.DisposedEvent.Await() / loop: ...`と書くだけで、退出時にプレイヤー単位のループが自動で終わります。

Scene Graphなら、player_managerがプレイヤーごとにslot entityを作り、各機能がその下にview entityを作る形も使えます。機能を止めるときはdetachイベントを送って、viewに自分を消させます。同じプレイヤーのview同士は、slotからSendDownするイベントでやりとりします。

### 5. プレイヤーを見張るループの型

プレイヤーごとに1本のコルーチンを持たせると、状態はmapではなくローカル変数に置けます。ループの中で`Player.IsActive[]`が失敗したらbreakします。

参加直後に少し遅れて表示する場合は、spawn内で待った後にもう一度IsActiveを確認してください。GetPlayerInputがまだ取れないこともあるので、未購読のプレイヤーは見張りのたびに取り直します。着地や離陸などは、直前の値と比べて変わった瞬間だけを検出します。

### 6. 自前の全体イベントは「ラウンドごとに再送される」ことを前提にする

ラウンド開始で、既存プレイヤーに`player_joined_event`のような自前の参加通知を再送する設計があります。この場合、通知を受けて報酬やアイテムを渡す処理は二重付与になります。「このセッションで付与済みか」は別に持っておきましょう。

同じように、ラウンド終了で全員に`player_left_event`のような退出通知を送ると、それで区切った滞在時間などはラウンドごとに数え直しになります。本当の退出は`Playspace.PlayerRemovedEvent()`で取ります（[PlayerLeaveCleanup](PlayerLeaveCleanup.md)）。

### 7. 参加直後の初期化を2段に分ける

参加した瞬間に「登録」と「参加した」の全体通知を同時に行うと、受け手の準備より先に通知が届くことがありました。受け手は、別の機能や標準HUDの調整などです。そこで、登録はすぐ行い、入口への移動と通知は1フレーム後にする2段にしました。順番依存がこれで解消したかは、まだ確認していません。

キャラクターがまだ無いこともあります。場所のBGMやHUDのようなキャラクター前提の処理を参加時に1回だけ行うと、届かないまま二度と鳴りません。初回スポーンの後にもう一度掛け直しましょう。

### 8. 取りこぼしは網羅しきれないので、定期の見張りで「あるべき状態」に直す

通知の経路を全部直しても、参加や退出の取りこぼしは残ります。そこで、ラウンド中は2秒ごとに「あるべき状態」と実際の状態を比べて直す見張りを足しました。ラウンドの世代番号を持って、ラウンドが変わったら止めます。

直す対象の例は、次のようなものです。

- 島にいるのに未登録、登録があるのに不在
- HUDが未表示
- キャラクターの初出現で入力Mappingを付け直す
- 退出者の`[player]`のmapの掃除

直したときはログを残して、元の取りこぼしを探す手がかりにします。

途中参加者がメニューやOKを押せなくなる原因は、まだ候補の段階です（未検証）。1つは、入力Mappingを「数が0から1のときだけ」付けていて、一度付け損ねると二度と付かないことです。もう1つは、キャラクターが出る前に操作用UIの土台を足したままにしていたことです。

周期的な再Addは入力を乱すおそれがあるので、キャラクターの出現などのきっかけでだけ行います。Mappingの付け外しの方針は、[InputAndInteractionDevices](InputAndInteractionDevices.md)の2にあります（要確認）。参加直後の状態の取りこぼしは、読み取る側にエラーログがあるかと、同じサーバーで正常な人がいるかで切り分けます（[PlaytestVerificationAndLogging](PlaytestVerificationAndLogging.md)の7）。

### 9. 「全員のロードが終わったら始める」は、サーバーで画面を閉じた時点を代わりにし、必ず上限を付ける

v43.10の時点では、クライアントの読み込み完了をVerseから知る手段は見つかっていません。ロード画面を、サーバーが見積もった秒数だけ出して閉じる作りなら、「全員の画面が閉じた」をロードの終わりとみなします。

待ちには必ず上限を付けてください。例えば、画面を出した長さ+3秒、さらに受け手の側で20秒です。時間切れ、リスポーン、退出、強制移動で閉じた場合も「閉じた」と数えます。ロード画面が置かれていなければ、すぐ進めます。開始の合図は1回のプレイで1回なので、途中参加者のロードは待ちません。

待っている間も「開始前」として扱います（`IsInPreGame = 待ち中? or カウントダウン中`）。そうしないと、待ち中の退出で結果画面が出たり、途中参加の判定を誤ったりします。

待っている間にプレイが終わった、次に進んだという場合は始めません。プレイの世代番号で照合して（[01_VerseLanguage/SpawnGenerationGuard](../01_VerseLanguage/SpawnGenerationGuard.md)）、リセットでフラグを戻します。

### 10. 現在のラウンド番号を取る

```verse
# 断片: using は /Fortnite.com/Game と /Verse.org/SceneGraph など
GetRoundNumber(Owner:entity)<transacts><decides>:int =
    Owner.GetSimulationEntity[].GetFortRoundManager[].RoundNumber
```

Verseだけで取る場合は、`fort_round_manager.RoundNumber`を読みます。デバイスを置いているなら、`round_settings_device.RoundNumber`でも読めます。

`fort_round_manager.RoundNumber`は、最初のラウンドの前は0で、ラウンド開始で1増えます。SubscribeRoundStartedのコールバックが呼ばれた時点で、もう更新されています。ラウンドの間も値を保ち、ゲーム終了で0に戻ります。ここはv44.00のdigestの説明で、実機では未検証です。

### 11. 途中参加で観戦から始まった人も`GetPlayers()`に入る

`GetPlayspace().GetPlayers()`の人数をそのまま「遊んでいる人数」にすると、観戦で入った人まで数えてしまいます。代わりに、プレイヤーカウンターの仕掛けで数える方法があります。

この状態の人に`IsSpectator[]`が成功しなかった、という報告もあります。`IsSpectator[]`だけで除外しないでください。どちらもUEFNではまだ確認していません。

## v43での変更

自分で作った`event(t)`や`event()`にも、Subscribeできるようになりました。戻り値はcancelableで、`event(int)`を`listenable(int)`に代入することもできます。v42までは自前のeventにSubscribeできず、Awaitのループで待つしかありませんでした。

ただし、Subscribeのハンドラからspawnする書き方は、v43でも必要です。digestの`subscribable(t).Subscribe(Callback:type {_(:t):void})<transacts>:cancelable`は、コールバックに`<suspends>`を許していません。待ちを含む処理は、ハンドラの中でspawnするか、Awaitのループで書いてください（[01_VerseLanguage/SubscriptionLifecycle](../01_VerseLanguage/SubscriptionLifecycle.md)）。

## やってしまいがちな書き方

クライアントのロード完了をVerseから待とうとしたり、上限の無い待ちで開始を止めたりするのは避けましょう。OnBeginSimulationで取ったPlayspaceを、ラウンドをまたいで使い続けるのも同じです。

`GetPlayers()`の走査だけで購読しないと、途中参加者が無視されます。逆に、購読だけして既存プレイヤーを走査しないのも抜けになります。後始末をOnEndSimulationにだけ書いたり、参加直後に一度だけ`GetPlayerInput[]`やCharacterを取って失敗したら諦めたり、という書き方にも気を付けてください。

## 確認したこと
- ビルドで確認（v43.00）: 自前のeventにSubscribeでき、`listenable(int)`への代入も通ること。
- 片側だけ確認（v43.00実機）: Subscribeしたコールバックが実行時にも呼ばれ、`Cancel()`の後は呼ばれないこと。
- 片側だけ確認（v43.12のビルドとゲーム内のMCP操作。実機では見ていない）: 8の定期の見張り。
- 片側だけ確認（v43.10、コード読み。動作はBuildAllまで）: 9のロード待ち。
- 型チェックのみ（v44.00）: 2のサンプル。
- 未検証: 7の2段の初期化で順番依存が解消したか（反映と動作は見ました。v43.10時点）。8の途中参加者が押せなくなる原因。10のラウンド番号（digestの説明のみ）。11の観戦者の扱い。
- 要確認: 8で参照している、入力Mappingの付け外しの方針。

## 関連
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md)
- [PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md)
- [InputAndInteractionDevices](InputAndInteractionDevices.md)
- [PlaytestVerificationAndLogging](PlaytestVerificationAndLogging.md)
- [01_VerseLanguage/SubscriptionLifecycle](../01_VerseLanguage/SubscriptionLifecycle.md)
- [01_VerseLanguage/SpawnGenerationGuard](../01_VerseLanguage/SpawnGenerationGuard.md)
