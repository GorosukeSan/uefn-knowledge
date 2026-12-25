# 実時刻スケジュールの設計（時計は 1 つ・値は現在時刻から計算・変化時だけ書く）

> 要約: 実時刻で動くイベントやカウントダウンを並べたら、数字の切り替わりがそろわない、毎秒の処理が重そう。そんな人向けに、時計を1つにして、変わったときだけ書く作り方を紹介します。
> 対象: UEFN v43.00

## 毎秒ループを並べると困ること

`GetSecondsSinceEpoch`で動くイベント、カウントダウン、日替わりの仕組みを、たくさん並べる場面の話です。実時刻で動く機能を新しく作るときや、既存の毎秒ループを軽くしたいときに読んでください。

スケジュールのcomponentごとに`Sleep(1.0)`のループを持たせて、開始を乱数でずらす作りだと、K個置いたときに処理が毎秒K回動きます。しかも動くタイミングがばらばらなので、並べた数字が同じ秒に切り替わりません。

表示の側も困ります。桁メッシュの`Visible`、マテリアルの値、widgetの`SetText`や`SetVisibility`、看板の`SetText`を毎秒無条件に書く場合です。値が変わっていなくても、レプリケートされるプロパティへの書き込みが「桁数 × 秒」「プレイヤー数 × 秒」で積み上がります。イベントの期間外も止まりません。

エポック秒を年月日に変換するとき、「1970年から1年ずつ引く」ループで書くと、1回で50周あまりのループとオブジェクト生成になります。桁ごとに毎秒呼ぶと、かなり無駄になります。

時間の長さを年・月・日に分けたあと、「月 = 30日」で足し戻すのも危険です。31日ある月をまたぐとずれます。たとえば1月1日からの45日は、1か月と14日に分かれ、足し戻すと44日になります。

これらは、設計を変えるとまとめて解決できます。実時刻の値は、すべて現在時刻Tから計算し直せるからです。そこで、ループはワールドに1本だけにして、表示は前回の値と違うときだけ書くようにします。

## 作り方

### 1. 値はすべて「現在時刻T」だけから計算する

スケジュール（開始エポック秒・長さ・間隔・前倒し・方式）は**データ**にして、ループを持たせません。持つのは`Evaluate(T:float)<computes>:schedule_snapshot`だけです。

`schedule_snapshot`はstructで、`State`、`CycleIndex:int`、`CycleStart`、`Elapsed`、`Remaining`、`UntilNextStart`が入ります。1 tickで1回だけ作り、表示側へ渡して使い回します。

繰り返しの場合は、「開始からの経過 ÷ 周期」の商が`CycleIndex`です。`CycleStart = Start + CycleIndex × 周期`になります。

状態、残り、経過、周期番号、表示値は**保存しません**。サーバの再起動や途中参加、やり直しのあとでも、Tから同じ値が出ます。

保存するのは`@editable`の設定と、必要なら「最後に参加した周期番号の`CycleIndex:int`」だけです。後者は、報酬の二重受け取りを防ぐためのものです。時刻を保存する場合は、intの秒にします。

### 2. ループはワールドに1本、整数秒の境目に合わせて動かす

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
        set LastNow = Max(GetSecondsSinceEpoch() + DebugOffsetSeconds, LastNow)   # 時計が戻っても、返す値は戻らない
        LastNow

    OnSimulate<override>()<suspends>:void =
        Tick(Now())                                # 開始直後に 1 回。途中開始のサーバでも状態が先に決まる
        loop:
            T := Now()
            Wait := if (C := Ceil[T]) then C * 1.0 - T + 0.02 else 1.0   # Ceil は <decides>
            Sleep(Wait)                            # 次の整数秒の直後に再開する（Sleep はフレーム単位、約 0.033 秒）
            Tick(Now())

    Tick<private>(T:float):void =
        # 1) 全スケジュールを Evaluate し、State か CycleIndex が前回と違うものだけ StateChanged を Signal
        # 2) そのあとで SecondEventInternal.Signal(T)（表示側が古い状態で 1 回だけ書くのを防ぐ順番）
        SecondEventInternal.Signal(T)
```
（型チェック済み・v44.00。1) のスケジュール評価は省略している）

ワールドに1つの時計componentです。次の整数秒の直後に処理が再開するように、待つ長さを毎回計算しています。再開したら状態の変化を先に知らせて、そのあとで秒のイベントを送ります。

時刻の`GetSecondsSinceEpoch()`は`/Verse.org/Verse`にある`<reads>`の関数です。**同じトランザクションの中では値が変わらない**ので、1 tickの中の値は自然にそろいます（[01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md)の5）。v43.00のセッションでは、`SecondsSinceEpochClock.GetSeconds()`も同じ値でした。

v43の`timer`は、実時刻のスケジュールには使いません。止めたり倍速にしたりできる「ラウンド内の時間」向けだからです。`@experimental`でもありますが、v43.00のビルドでは警告が出ません（[01_VerseLanguage/TimerAndPlayable](../01_VerseLanguage/TimerAndPlayable.md)）。

`GetSimulationElapsedTime()`は、一時停止できるゲーム内カウントダウンのような「ラウンドの中の相対時間」にだけ使います。実時刻のスケジュールは止められないので、止めたいものは別の仕組みに分けてください。

デバッグ用の時刻オフセットは、**時計が1か所で**持ちます。スケジュールごとに持つと、横に並んだものがずれてしまいます。上書きには間隔の制限を付けて、本番環境では無効にしましょう（[04_Gameplay_Platform/DebugFeaturesAndPublishSafety](../04_Gameplay_Platform/DebugFeaturesAndPublishSafety.md)）。

この形は、「多数の物に同じ定期計算をする」場面全般に使えます。NPC同士の距離、範囲内の判定、HUDの一斉更新などです。

たとえばNPCが各自0.25秒ごとに全員との距離を比べると、O(P²)になります。位置も毎回2回読みます。これをマネージャー1つが、1回でまとめて見る形にします。

多数のスケジュールを1つの時計にまとめると、処理の再開は毎秒K回から1回になります。日時の変換も、桁 × 秒から分に1回程度まで減ります。ただし、別のサーバ同士の表示が、1秒未満の精度でそろうとは考えないでください。

### 3. 状態の変化だけを知らせる。途中参加や時刻を飛ばしたときは`ApplyCurrent`

状態の通知は、`StateChangedEventInternal<private>:event(tuple(old, new))`と、`MakeProxyListenable`で作る公開listenableにします（[01_VerseLanguage/CustomEventsAndAwaitLoops](../01_VerseLanguage/CustomEventsAndAwaitLoops.md)の3）。Signalするのは、`State`か`CycleIndex`が前回と違うときだけです。

Action（Kit）は、状態変化をサブスクライブするほかに**`ApplyCurrent(Snapshot)`**を1つ持ちます。同じ値で何回呼んでも同じ結果になるように書いてください。呼ぶのは次のような場面です。

サーバがイベント期間の途中で始まった場合は、最初のtickのOngoingを「今の位置に合わせる」として扱います。「NotStartedからOngoingが始まった」とは扱いません。シーケンスは`Play`と`SetPlaybackTime(Elapsed)`で合わせて、許容時間を過ぎていたら再生しません（[03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)）。

途中参加の場合は、その人にだけ`ApplyCurrent`します。全員へ送り直すことはしません。デバッグで時刻を飛ばした場合も、途中の変化を全部再生せず、全員に1回だけ`ApplyCurrent`します。

プレイヤー状態の監視は、ActionごとにN本のコルーチンをspawnしないようにします。マネージャーの`listenable(tuple(player, state))`を、Actionが1回`Subscribe`すれば足ります。

### 4. 表示側は前回の値と違うときだけ書く

桁メッシュ、マテリアル値、看板、widgetのtextやvisibilityやenabledは、**前回書いた値を覚えておき、違うときだけ書きます**。これで秒の桁は毎秒、分の桁は毎分、日の桁は毎日しか書かなくなります（[03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md)の4、[01_VerseLanguage/FailableIdioms](../01_VerseLanguage/FailableIdioms.md)の変化検知）。

開始前のカウントダウンのようなプレイヤーごとのUIは、「期間に入った」「出た」の変化だけで表示を切り替えます。期間外のプレイヤー全員へ、毎秒`Hide()`を送らないでください。

カウントダウンの数字は、次のどちらかにします。

- (a) `timer_device`に任せます。期間に入った時点で、`SetActiveDuration(残り秒, Agent)`、`Start(Agent)`の順に呼びます（Agent付きのオーバーロードがあります）。数えるのはデバイスなので、Verseから呼ぶのは1人1回で済みます。
- (b) Verseのフィールドに入れる場合は、期間中のプレイヤーにだけ、整数が変わったときに1回だけ書きます。

プレイヤーが動いたかどうか、のような位置の監視もあります。1人ずつ毎フレーム`GetTransform()`で見ると重いので、0.1〜0.25秒間隔にするか、入力やボリュームのイベントを使いましょう。

### 5. 日付・残り日数・精度

**残り日数は`Floor(残り秒 / 86400)`**で直接出します。年・月・日に分けてから足し戻すと、先ほどの30日ずれが起きます。

「毎日5時に切り替わる」ような日付は、`Floor((T + TimeZoneOffset − 5h) / 86400)`で**日番号**にして比べます。夏時間の無いタイムゾーンなら、+9h = 32400秒のような固定のオフセットで大丈夫です。

エポック秒から年月日への変換は、1分に1回のように、表示が変わったときだけ行います。年のループはやめて、日数から年月日を一度に出す計算（civil-from-days）にします。v43.00のVerseには、日時型がありません。

精度にも少し注意が必要です。Verseのfloatは倍精度なので、約1.8e9のエポック秒はそのまま扱えます。ところが**マテリアルのパラメータは単精度**です。

単精度の数は、1.8e9の大きさでは128刻みになります。エポック秒をそのまま渡すと、128秒単位に丸められます。桁の値や残り秒など、小さい値にしてから渡してください。

## やりがちな失敗

スケジュールごとに`Sleep(1.0)`のループを持つと、動くタイミングがばらばらになり、処理の回数もK倍になります。値が変わっていないのに、毎秒や毎tickで`set Mesh.Visible`、マテリアル値、`SetText`、`SetVisibility`を書くのも避けてください。期間外のプレイヤー全員への毎秒の`Hide()`も同じです。

状態や残り時間をセーブやvarに「覚えて」おいて、Tから計算し直さないと、途中参加や再起動でずれます。「月 = 30日」で日数を足し戻すことや、エポック秒を単精度のマテリアルパラメータに渡すことも避けましょう。

もう一つ、他のManagerの準備を`Sleep(0.1)`で待つのはやめてください。順番は保証されないので、準備完了のイベントを待ちます（[Manager / Registryの探し方と依存の示し方](ManagerAndRegistryLookup.md)）。

## 関連
- [起点component ＋ 子孫Action / 公開イベントによるプラグイン型拡張](EventHubAndActionPlugins.md)
- [Manager / Registryの探し方と依存の示し方](ManagerAndRegistryLookup.md)
- [01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md)
- [01_VerseLanguage/TimerAndPlayable](../01_VerseLanguage/TimerAndPlayable.md)
- [01_VerseLanguage/CustomEventsAndAwaitLoops](../01_VerseLanguage/CustomEventsAndAwaitLoops.md)
- [03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md)
- [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)
- [04_Gameplay_Platform/DebugFeaturesAndPublishSafety](../04_Gameplay_Platform/DebugFeaturesAndPublishSafety.md)
