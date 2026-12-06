# 実時刻スケジュールの設計（1 本の時計・純粋な評価・変化時だけ書く）

> 要約: 実時刻（`GetSecondsSinceEpoch`）で動くイベント・カウントダウン・日替わりを多数並べるときの形。ループは世界に 1 本だけにし、整数秒の境目に合わせて起こし、各スケジュールは「現在時刻 T から状態を返す純粋な関数」にして、表示側は前回の値と違うときだけ書く。残り日数は暦で数えず `Floor(秒/86400)`。実時刻ものを新しく作る・既存の毎秒ループを軽くするときに読む。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計はコードを読んだ上での見積もりと推論。API の挙動は節ごとに根拠を書く）

## 問題 / 背景
- スケジュール component ごとに `Sleep(1.0)` のループを持たせ、開始を乱数でずらす作りは、K 個置くと毎秒 K 回起きる。位相がばらばらなので、並べた数字が同じ秒に切り替わらない。
- 表示側（桁メッシュの `Visible`、マテリアルの値、widget の `SetText` / `SetVisibility`、看板の `SetText`）を毎秒無条件に書くと、値が変わっていなくても、複製されるプロパティへの書き込みが「桁数 × 秒」「プレイヤー数 × 秒」で積み上がる。イベント期間外も止まらない。
- エポック秒 → 年月日の変換を「1970 年から 1 年ずつ引く」ループで書くと、1 回あたり 50 周あまりのループとオブジェクト生成になる。これを桁ごと・毎秒呼ぶと無駄が大きい（未検証。コードを読んだ上での見積もり）。
- 未検証（コードを読んだ上での計算）: 時間の長さを年・月・日に分けたあと、「月 = 30 日」で足し戻すと、31 日以上で 1〜2 日ずれる（45 日 → 1 か月 14 日 → 44 日、59 日 → 58 日）。
- 上の問題はどれも「速さ」ではなく「作り」の問題で、実時刻の値は全部 T から計算し直せる、という性質を使うと一度に消える。

## 解決策

### 1. 値はすべて「現在時刻 T」の純粋な関数にする
- スケジュール（開始エポック秒・長さ・間隔・前倒し・方式）は**データ**で、ループを持たない。`Evaluate(T:float)<computes>:schedule_snapshot` だけを持つ。
- `schedule_snapshot` は struct（`State`、`CycleIndex:int`、`CycleStart`、`Elapsed`、`Remaining`、`UntilNextStart`）。1 tick で 1 回だけ作り、表示側へ配って使い回す。
- 繰り返しは「開始からの経過 ÷ 周期」の商が `CycleIndex`、`CycleStart = Start + CycleIndex × 周期`。
- 状態・残り・経過・周期番号・表示値は**保存しない**。サーバの再起動・途中参加・やり直しのあとでも、T から同じ値になる。保存するのは `@editable` の設定と、必要なら「最後に参加した周期番号 `CycleIndex:int`」（報酬の二重受け取り防止）だけ。時刻を保存するなら int の秒にする。

### 2. ループは世界に 1 本、整数秒の境目に合わせて起こす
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
- 時刻は `GetSecondsSinceEpoch()`（`/Verse.org/Verse`、`<reads>`）。**同じトランザクションの中では値が変わらない**（v43 の digest の説明。→ [01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md) の 5）ので、1 tick の中の値が自然にそろう。v43 の `SecondsSinceEpochClock.GetSeconds()` も同じ値だった（片側だけ確認（v43.00））。
- v43 の `timer` は、実時刻のスケジュールには使わない。止められる・倍速にできる「ラウンド内の時間」向けで、`@experimental` でもある（v43.00 のビルドでは警告が出ないが、公開時の扱いは未確認。→ [01_VerseLanguage/TimerAndPlayable](../01_VerseLanguage/TimerAndPlayable.md)）。
- `GetSimulationElapsedTime()` は「ラウンドの中の相対時間」にだけ使う（一時停止できるゲーム内カウントダウンなど）。実時刻のスケジュールは止められないので、止めたいものは別系統にする。
- デバッグ用の時刻オフセットは、**時計が 1 か所で**持つ（スケジュールごとに持つと、横に並ぶものがずれる）。上書きには間隔制限を付け、本番環境では無効にする（→ [04_Gameplay_Platform/DebugFeaturesAndPublishSafety](../04_Gameplay_Platform/DebugFeaturesAndPublishSafety.md)）。
- 同じ形は「多数の物について同じ定期計算をする」全般に使える。NPC どうしの距離（各 NPC が 0.25 秒ごとに全員と比べると O(P²) で、位置も毎回 2 回読む）、範囲内判定、HUD の一斉更新など。マネージャー 1 つが 1 回でまとめて見る。未検証（負荷差はコードを読んだ上での見積もり）。
- 多数のスケジュールが 1 本の時計に乗ると、起床は毎秒 K 回 → 1 回、日時変換は桁 × 秒 → 分に 1 回程度になる（未検証。コードを読んだ上での見積もり）。サーバをまたいで 1 秒未満でそろうことは期待しない。

### 3. 状態の変化だけを配る。途中参加・時刻ジャンプは `ApplyCurrent`
- 状態通知は `StateChangedEventInternal<private>:event(tuple(old, new))` ＋ `MakeProxyListenable` の公開 listenable（→ [01_VerseLanguage/CustomEventsAndAwaitLoops](../01_VerseLanguage/CustomEventsAndAwaitLoops.md) の 3）。Signal するのは、`State` か `CycleIndex` が前回と違うときだけ。
- Action（Kit）は、状態変化を購読するほかに **`ApplyCurrent(Snapshot)`** を 1 つ持ち、同じ値で何度呼んでも結果が同じになるように書く（冪等）。呼ぶ場面:
  - サーバ開始がイベント期間の途中: 初回 tick の Ongoing を、「NotStarted → Ongoing の始まり」ではなく「今の位置に合わせる」として扱う。シーケンスは `Play` ＋ `SetPlaybackTime(Elapsed)`、許容時間を過ぎていたら再生しない（→ [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)）。
  - 途中参加: その人にだけ `ApplyCurrent`。全員への再送はしない。
  - デバッグで時刻を飛ばした: 途中の変化を全部再生せず、全員に 1 回だけ `ApplyCurrent`。
- プレイヤー状態の監視は、Action ごとに N 本のコルーチンを spawn せず、マネージャーの `listenable(tuple(player, state))` を Action が 1 回 `Subscribe` する。

### 4. 表示側は前回の値と違うときだけ書く
- 桁メッシュ・マテリアル値・看板・widget の text / visibility / enabled は、**前回書いた値を覚えておき、違うときだけ書く**。秒の桁は毎秒、分の桁は毎分、日の桁は毎日しか書かなくなる（→ [03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md) の 4、[01_VerseLanguage/FailableIdioms](../01_VerseLanguage/FailableIdioms.md) の変化検知）。
- プレイヤーごとの UI（5 分前カウントダウンなど）は、表示・非表示を「期間に入った / 出た」の変化だけで切り替える。期間外のプレイヤー全員へ、毎秒 `Hide()` を送らない。
- カウントダウンの数字は、次のどちらか。
  - (a) `timer_device` に任せる: 期間に入った時点で `SetActiveDuration(残り秒, Agent)` → `Start(Agent)`（v43 の digest。Agent 付きのオーバーロードがある）。数えるのはクライアント側なので、1 人 1 回で済む。未検証（見た目と同期のずれ）。
  - (b) Verse のフィールドに入れるなら、期間中のプレイヤーにだけ、整数が変わったときに 1 回だけ書く。
- 位置の監視（エモート中に動いたか、など）を参加者ごとに毎フレーム `GetTransform()` で見るより、0.1〜0.25 秒間隔か、入力・ボリュームのイベントにする。

### 5. 日付・残り日数・精度
- **残り日数は `Floor(残り秒 / 86400)`** で直接出す。年・月・日に分けてから足し戻さない（背景の 30 日ずれ）。
- 「毎日 5 時に切り替わる」のような日付は、`Floor((T + TimeZoneOffset − 5h) / 86400)` で**日番号**にして比べる。夏時間の無いタイムゾーンは、固定オフセット（例 +9h = 32400 秒）でよい。
- エポック秒 → 年月日の変換は、表示が変わったとき（1 分に 1 回など）だけ行う。年ループではなく、「日数から年月日を一度に出す」計算（civil-from-days）にする。日時型は、v43.00 の Verse には無い。
- **float の精度**: Verse の float は倍精度なので、エポック秒（約 1.8e9）はそのまま扱える。ただし**マテリアルのパラメータは単精度**で、エポック秒をそのまま渡すと 128 秒くらいの刻みに丸められる。桁の値・残り秒など、小さい派生値にしてから渡す。未検証（単精度の一般論。UEFN のマテリアルで実測していない）。

## アンチパターン
- スケジュール component ごとに `Sleep(1.0)` ループを持ち、開始を乱数でずらす（位相がばらばらになり、起床も K 倍）。
- 毎秒・毎 tick、値が変わっていなくても、`set Mesh.Visible` / マテリアル値 / `SetText` / `SetVisibility` を書く。
- イベント期間外のプレイヤー全員に、毎秒 `Hide()` を送る。
- 状態・残り時間をセーブや var に「覚えて」おき、T から計算し直さない（途中参加・再起動でずれる）。
- 「月 = 30 日」で日数を足し戻す。エポック秒を単精度のマテリアルパラメータに渡す。
- 他の Manager の準備を `Sleep(0.1)` で待つ（順番の保証にならない。準備完了イベントを待つ → [ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)）。

## 関連
- [EventHubAndActionPlugins](EventHubAndActionPlugins.md)
- [ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)
- [01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md)
- [01_VerseLanguage/TimerAndPlayable](../01_VerseLanguage/TimerAndPlayable.md)
- [01_VerseLanguage/CustomEventsAndAwaitLoops](../01_VerseLanguage/CustomEventsAndAwaitLoops.md)
- [03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md)
- [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)
- [04_Gameplay_Platform/DebugFeaturesAndPublishSafety](../04_Gameplay_Platform/DebugFeaturesAndPublishSafety.md)
