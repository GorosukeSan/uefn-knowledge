# 実時刻スケジュールの設計（1 本の時計・純粋な評価・変化時だけ書く）

> 要約: 実時刻で動くイベントやカウントダウンを並べたら、数字の切り替わりがそろわない、毎秒の処理が重そう。そんな人向けに、時計を1本にして、変わったときだけ書く作り方を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計はコードを読んだ上での見積もりと推論。API の挙動は節ごとに根拠を書く）

## 毎秒ループを並べると困ること

`GetSecondsSinceEpoch`で動くイベント、カウントダウン、日替わりの仕組みを、たくさん並べる場面の話です。実時刻ものを新しく作るときや、既存の毎秒ループを軽くしたいときに読んでください。

スケジュールのcomponentごとに`Sleep(1.0)`のループを持たせて、開始を乱数でずらすと、K個置いたら毎秒K回起きます。しかも位相がばらばらなので、並べた数字が同じ秒に切り替わりません。

表示の側も困ります。桁メッシュの`Visible`、マテリアルの値、widgetの`SetText`や`SetVisibility`、看板の`SetText`を毎秒無条件に書く場合です。値が変わっていなくても、複製されるプロパティへの書き込みが「桁数 × 秒」「プレイヤー数 × 秒」で積み上がります。イベントの期間外も止まりません。

エポック秒を年月日に変換するとき、「1970年から1年ずつ引く」ループで書くと、1回で50周あまりのループとオブジェクト生成になります。桁ごとに毎秒呼ぶと、かなり無駄になります。

時間の長さを年・月・日に分けたあと、「月 = 30日」で足し戻すのも危険です。31日以上で1〜2日ずれます。45日は1か月14日になって44日に、59日は58日になります。

これらは「速さ」の問題に見えて、実は「作り」の問題です。実時刻の値は全部Tから計算し直せる、という性質を使うと一度に消えます。そこで、ループは世界に1本だけにして、表示は前回の値と違うときだけ書くようにします。

## 作り方

### 1. 値はすべて「現在時刻T」の純粋な関数にする

スケジュール（開始エポック秒・長さ・間隔・前倒し・方式）は**データ**にして、ループを持たせません。持つのは`Evaluate(T:float)<computes>:schedule_snapshot`だけです。

`schedule_snapshot`はstructで、`State`、`CycleIndex:int`、`CycleStart`、`Elapsed`、`Remaining`、`UntilNextStart`が入ります。1 tickで1回だけ作り、表示の側へ配って使い回します。

繰り返しの場合は、「開始からの経過 ÷ 周期」の商が`CycleIndex`です。`CycleStart = Start + CycleIndex × 周期`になります。

状態、残り、経過、周期番号、表示値は**保存しません**。サーバの再起動や途中参加、やり直しのあとでも、Tから同じ値が出ます。

保存するのは`@editable`の設定と、必要なら「最後に参加した周期番号の`CycleIndex:int`」だけです。後者は、報酬の二重受け取りを防ぐためのものです。時刻を保存する場合は、intの秒にします。

### 2. ループは世界に1本、整数秒の境目に合わせて起こす

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

realtime_clock_component<public> := class<final_super>(component):
    var DebugOffsetSeconds<private>:float = 0.0
    var LastNow<private>:float = 0.0
    SecondEventInternal<private><final>:event(float) = event(float){}
    SecondEvent<public><final>:listenable(float) = MakeProxyListenable(SecondEventInternal)

    Now<public>()<transacts>:float =             # var を書き換えるので <reads> では足りない
        set LastNow = Max(GetSecondsSinceEpoch() + DebugOffsetSeconds, LastNow)   # 時計が戻っても単調
        LastNow

    OnSimulate<override>()<suspends>:void =
        Tick(Now())                                # 開始直後に 1 回。途中開始のサーバでも状態が先に決まる
        loop:
            T := Now()
            Wait := if (C := Ceil[T]) then C * 1.0 - T + 0.02 else 1.0   # Ceil は <decides>
            Sleep(Wait)                            # 次の整数秒の直後に起きる（Sleep はフレーム単位、約 0.033 秒）
            Tick(Now())

    Tick<private>(T:float):void =
        # 1) 全スケジュールを Evaluate し、State か CycleIndex が前回と違うものだけ StateChanged を Signal
        # 2) そのあとで SecondEventInternal.Signal(T)（表示側が古い状態で 1 回だけ書くのを防ぐ順番）
        SecondEventInternal.Signal(T)
```
（型チェック済み・v44.00。1) のスケジュール評価は省略している）

世界に1つの時計componentです。次の整数秒の直後に起きるように、待つ長さを毎回計算しています。起きたら状態の変化を先に配って、そのあとで秒のイベントを流します。

時刻の`GetSecondsSinceEpoch()`は`/Verse.org/Verse`にある`<reads>`の関数です。**同じトランザクションの中では値が変わらない**ので、1 tickの中の値は自然にそろいます（[01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md)の5）。v43の`SecondsSinceEpochClock.GetSeconds()`も同じ値でした。

v43の`timer`は、実時刻のスケジュールには使いません。止めたり倍速にしたりできる「ラウンド内の時間」向けだからです。`@experimental`でもあり、v43.00のビルドでは警告が出ませんが、公開時の扱いはまだ確認していません（[01_VerseLanguage/TimerAndPlayable](../01_VerseLanguage/TimerAndPlayable.md)）。

`GetSimulationElapsedTime()`は、一時停止できるゲーム内カウントダウンのような「ラウンドの中の相対時間」にだけ使います。実時刻のスケジュールは止められないので、止めたいものは別系統にしてください。

デバッグ用の時刻オフセットは、**時計が1か所で**持ちます。スケジュールごとに持つと、横に並んだものがずれてしまいます。上書きには間隔の制限を付けて、本番環境では無効にしましょう（[04_Gameplay_Platform/DebugFeaturesAndPublishSafety](../04_Gameplay_Platform/DebugFeaturesAndPublishSafety.md)）。

この形は、「多数の物に同じ定期計算をする」場面全般に使えます。NPC同士の距離、範囲内の判定、HUDの一斉更新などです。

たとえばNPCが各自0.25秒ごとに全員との距離を比べると、O(P²)になります。位置も毎回2回読みます。これをマネージャー1つが、1回でまとめて見る形にします。

多数のスケジュールが1本の時計に乗ると、起床は毎秒K回から1回になります。日時の変換も、桁 × 秒から分に1回程度まで減ります。ただし、サーバをまたいで1秒未満でそろうことは期待しないでください。

### 3. 状態の変化だけを配る。途中参加・時刻ジャンプは`ApplyCurrent`

状態の通知は、`StateChangedEventInternal<private>:event(tuple(old, new))`と、`MakeProxyListenable`で作る公開listenableにします（[01_VerseLanguage/CustomEventsAndAwaitLoops](../01_VerseLanguage/CustomEventsAndAwaitLoops.md)の3）。Signalするのは、`State`か`CycleIndex`が前回と違うときだけです。

Action（Kit）は、状態変化を購読するほかに**`ApplyCurrent(Snapshot)`**を1つ持ちます。同じ値で何度呼んでも結果が同じになる（冪等な）ように書いてください。呼ぶのは次のような場面です。

サーバがイベント期間の途中で始まった場合は、最初のtickのOngoingを「今の位置に合わせる」として扱います。「NotStartedからOngoingが始まった」とは扱いません。シーケンスは`Play`と`SetPlaybackTime(Elapsed)`で合わせて、許容時間を過ぎていたら再生しません（[03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)）。

途中参加の場合は、その人にだけ`ApplyCurrent`します。全員へ送り直すことはしません。デバッグで時刻を飛ばした場合も、途中の変化を全部再生せず、全員に1回だけ`ApplyCurrent`します。

プレイヤー状態の監視は、ActionごとにN本のコルーチンをspawnしないようにします。マネージャーの`listenable(tuple(player, state))`を、Actionが1回`Subscribe`すれば足ります。

### 4. 表示側は前回の値と違うときだけ書く

桁メッシュ、マテリアル値、看板、widgetのtextやvisibilityやenabledは、**前回書いた値を覚えておき、違うときだけ書きます**。これで秒の桁は毎秒、分の桁は毎分、日の桁は毎日しか書かなくなります（[03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md)の4、[01_VerseLanguage/FailableIdioms](../01_VerseLanguage/FailableIdioms.md)の変化検知）。

5分前カウントダウンのようなプレイヤーごとのUIは、「期間に入った」「出た」の変化だけで表示を切り替えます。期間外のプレイヤー全員へ、毎秒`Hide()`を送らないでください。

カウントダウンの数字は、次のどちらかにします。

- (a) `timer_device`に任せます。期間に入った時点で、`SetActiveDuration(残り秒, Agent)`、`Start(Agent)`の順に呼びます（Agent付きのオーバーロードがあります）。数えるのはクライアント側なので、1人1回で済みます。見た目と同期のずれは、まだ確かめていません。
- (b) Verseのフィールドに入れる場合は、期間中のプレイヤーにだけ、整数が変わったときに1回だけ書きます。

エモート中に動いたか、のような位置の監視もあります。参加者ごとに毎フレーム`GetTransform()`で見ると重いので、0.1〜0.25秒間隔にするか、入力やボリュームのイベントを使いましょう。

### 5. 日付・残り日数・精度

**残り日数は`Floor(残り秒 / 86400)`**で直接出します。年・月・日に分けてから足し戻すと、先ほどの30日ずれが起きます。

「毎日5時に切り替わる」ような日付は、`Floor((T + TimeZoneOffset − 5h) / 86400)`で**日番号**にして比べます。夏時間の無いタイムゾーンなら、+9h = 32400秒のような固定のオフセットで大丈夫です。

エポック秒から年月日への変換は、1分に1回のように、表示が変わったときだけ行います。年のループはやめて、日数から年月日を一度に出す計算（civil-from-days）にします。v43.00のVerseには、日時型がありません。

精度にも少し注意が必要です。Verseのfloatは倍精度なので、約1.8e9のエポック秒はそのまま扱えます。ところが**マテリアルのパラメータは単精度**です。

エポック秒をそのまま渡すと、128秒くらいの刻みに丸められます。桁の値や残り秒など、小さい値にしてから渡してください。これは単精度の一般論で、UEFNのマテリアルでは実測していません。

## やりがちな失敗

スケジュールごとに`Sleep(1.0)`のループを持つと、位相がばらばらになり、起床もK倍になります。値が変わっていないのに、毎秒や毎tickで`set Mesh.Visible`、マテリアル値、`SetText`、`SetVisibility`を書くのも避けてください。期間外のプレイヤー全員への毎秒の`Hide()`も同じです。

状態や残り時間をセーブやvarに「覚えて」おいて、Tから計算し直さないと、途中参加や再起動でずれます。「月 = 30日」で日数を足し戻すことや、エポック秒を単精度のマテリアルパラメータに渡すことも避けましょう。

もう一つ、他のManagerの準備を`Sleep(0.1)`で待つのはやめてください。順番は保証されないので、準備完了のイベントを待ちます（[ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)）。

## 確認したこと
- コードは型チェック済みです（v44.00）。
- 片側だけ確認（v43.00）: `SecondsSinceEpochClock.GetSeconds()`が`GetSecondsSinceEpoch()`と同じ値だったこと。
- digestが元: 同じトランザクションの中では時刻の値が変わらないこと、`timer_device`にAgent付きのオーバーロードがあること。
- 未検証（コードを読んだ上での見積もりや計算）: 設計全体、年のループの重さ、30日で足し戻すずれ、まとめ役による負荷や起床回数の差。
- 未検証: `timer_device`に任せた場合の見た目と同期のずれと、単精度のマテリアルでの丸め。

## 関連
- [EventHubAndActionPlugins](EventHubAndActionPlugins.md)
- [ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)
- [01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md)
- [01_VerseLanguage/TimerAndPlayable](../01_VerseLanguage/TimerAndPlayable.md)
- [01_VerseLanguage/CustomEventsAndAwaitLoops](../01_VerseLanguage/CustomEventsAndAwaitLoops.md)
- [03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md)
- [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)
- [04_Gameplay_Platform/DebugFeaturesAndPublishSafety](../04_Gameplay_Platform/DebugFeaturesAndPublishSafety.md)
