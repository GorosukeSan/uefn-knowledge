# spawn した遅延処理を世代番号で無効化する

> 要約: 「3秒後に閉じる」の古い処理が次の表示まで閉じてしまう、という人向けに、spawnした遅延処理を世代番号で無効にする書き方を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 確認済み（v43.00）

## 古い処理が新しい状態を壊します
`spawn{}`には、取り消し用のハンドルを持たせにくいです。Show → Hide → Showと続くと、最初のShowの「3秒後に閉じる」が、2回目の表示を閉じてしまいます。

退出して再入場する間に旧い処理が新しい利用者を操作したり、復元の途中で次の入退場が来て二重に処理されたりと、実際のプロジェクトで繰り返し起きています。イベントハンドラや`OnReceive`は`<suspends>`ではなく待てないので、時間のかかる処理はspawnするしかありません。

## 対策

### 1. 世代番号（Serial）
開始のたびに世代番号を進めて、起きたときに番号が同じ場合だけ実行します。spawnを取り消す仕組みは要りません。自動クローズ、猶予時間、連続した要求の最後の1回だけ適用、追従ループの停止、期限切れの削除、復元の中断などに使えます。

#### 1つだけ持つ場合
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

「最後に当たってから3秒間は無敵」の例です。待っている間にもう一度当たると番号が進むので、古い方のEndGraceLaterは何もせずに終わります。

#### プレイヤーごとに持つ場合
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

`[player]`のmapに世代番号を持ちます。番号と状態は一緒に増減するので、1つのstructにまとめています。呼ぶ側は1つだけの場合と同じで、`Grace.IsInGrace[Player]`で判定してから`Grace.StartGrace(Player)`を呼びます。

### 2. インスタンスが同じかで判定する
プレイヤーごとの状態を`<unique>`クラス1つにまとめて、spawnのときに受け取ったインスタンスと今のインスタンスが同じか（`=`）を確かめます。複数のmapを1クラスにまとめて`Dispose`で一括して片付けると、漏れが減ります。

### 3. 多重起動フラグとdefer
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

ボタンの処理は`<suspends>`ではないのでspawnして、Busyの間は受け付けないようにしています。Busyは手で戻すと例外的な経路で忘れるので、`defer`で戻してあげます。

`BuyOffer`のように画面が閉じるまで返らないAPIも、選択ごとにspawnして、同じプレイヤーの処理中は受け付けないようにします。

### 4. spawnは最初の待機まで同期で走る
spawnの本体は、最初の中断点（`Sleep`、`Await`、suspends関数の待ち）までその場で実行されてから、呼び出し元に戻ります。実行順は「spawnの中（中断前）→ 呼び出し元 → spawnの中（Sleepの後）」でした。

そのため、待機しない処理ならspawnの直後に結果が見えて、待機する処理なら見えません。spawnした処理が遅れて走り、同じ通知の他の受け手が先に処理するように見える場合は、最初の待機より後の部分か、受け手の処理順が原因と考えられます。

「初回かどうか」のように順序が大事な判定は、呼ばれる側の関数の中に置いてください。spawn直後の値に依存するコードは、spawn先に待機を1つ足しただけで壊れてしまいます。

結果を返したい場合は、`var`を1つ持つ小さなクラス（結果箱）を引数で渡して、spawn先で`set`してあげます。クラスは参照型なので呼び出し元から見えますが、構造体では見えません。

### 5. spawnの制限
spawnの本体は、`<suspends>`の呼び出しでなければいけません。`<decides>`関数を直接spawnすると3511と3538になるので、失敗はsuspendsのラッパーの中で処理してください。また、spawnの中には`return`を書けません（3551）。

spawnしたタスクの中の`Err()`は、説明が食い違っています。公式ドキュメントは「タスクだけが終わる」、v43のdigestは「Verseランタイムを止める」としていて、どちらかは要確認です（[OutcomeTypes](OutcomeTypes.md)の5）。タスクだけが止まるつもりで、`Err`で抜けないようにしましょう。

オーバーフローなどの実行時エラーの後に、待っているタスクやdeferが動くかはまだ確認していません。動く前提にしないでください。

また、spawnしたtaskは自分のコードから直接キャンセルできません。v43.00の`task.Cancel`は`<epic_internal>`で、呼ぶと3593になります。取り消したいときは、世代番号か、spawn先で停止eventとraceさせます（[RaceSyncBranch](RaceSyncBranch.md)）。

### 6. ownerが消えてもタスクは動き続ける
spawnした非同期処理は、componentやentityが破棄された後も走り続けて、破棄済みのモノに触ることがあります。寿命で消える演出の縮小、飛行の追跡、デバッグ画面の再描画ループなどで起きる、実行時エラーの共通の原因です。

`OnSimulate`の中や`IsInScene`と連動して、component自身の終了で止まる判定を持たせましょう。中断される可能性がある`suspends`は引数に渡せないので、小さなラッパーメソッドで包みます。シーンに出入りするentityは、「終了済み」フラグを開始時にリセットしてください。

### 7. 見張って後から直す
参加や退出の取りこぼしは、網羅しきれません。ラウンド中に2秒ごとなどで「あるべき状態」と比べて直すのもオススメです。

見る対象は、島にいるのに未登録、登録はあるのに不在、HUD未表示、キャラ再出現時の入力設定の付け直し、退出者の`[player]`mapの掃除です。直したらログを残して、元の取りこぼしを探す手がかりにしましょう。この見張りは、1の世代番号（ラウンドごと）で止めます。

## 確認したこと
- 確認済み（v43.00）: 4の実行順。
- 公式ドキュメント: 4のspawnが最初の中断点まで実行されること、5の`<suspends>`の制限と3551。
- ビルドで確認（v43.00）: `task.Cancel`が3593になること。
- 片側だけ確認（v43.00〜v43.12）: 6のタスクが動き続けること、7の見張り（ビルドとセッションでの動作確認のみ）。
- 要確認: spawnしたタスクの中の`Err()`で何が止まるか。
- 未検証: 実行時エラーの後に、待機中のタスクやdeferが動くか。

## 関連
- [OutcomeTypes](OutcomeTypes.md)
- [RaceSyncBranch](RaceSyncBranch.md)
- [EventAndTaskSemantics](EventAndTaskSemantics.md)
