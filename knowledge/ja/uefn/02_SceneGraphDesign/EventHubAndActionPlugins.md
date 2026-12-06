# 起点 component ＋ 子孫 Action / 公開イベントによるプラグイン型拡張

> 要約: 「起点」（スケジュール・インタラクト・報酬ハブ・出来事の受け口）を 1 つ置き、処理は子孫の Action component や、他 Manager の公開イベントを購読するプラグインに任せる。既存機能を改修せずに演出・報酬・ミッションを増やせる。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計パターン。API 名は v43.00 の digest の宣言と照合した）

## 問題 / 背景
- 報酬・分析・ミッション・演出のたびに各機能へ呼び出しを足すと、機能間の結合が増える。

## 解決策

以下の `ReceiveStateChanged`・`ReceiveUpdate`・`ApplyCurrent`・`SubmitAnalytics`・Router・Dispatching フラグなどの関数名・部品名は、このパターンの例として書いた自作のもので、公式の API ではない。

### 1. 起点 → 子孫 Action（スケジュールの例）
- 抽象スケジュール基底（単発 / 間隔で繰り返し / 開始日基準で繰り返し の派生）が一定間隔で状態（NotStarted / Ongoing / WaitingForNext / Ended）を算出し、**変わったときだけ**子孫の Action 基底 component 群へ `ReceiveStateChanged(Old, New, Schedule)` を送る。毎ティックの更新が要る Action には `ReceiveUpdate` も送る。
- テレポート・シーケンス再生・HUD・ミュート・看板表示は Action を子に付けるだけで増える。
- 親スケジュール参照（`?entity`）で時刻を継承、前倒し開始。
- **ループはスケジュールごとに持たせない。** 世界に 1 つの時計 component が整数秒の境目に合わせて起き、全スケジュールを `Evaluate(T)` で評価し、状態が変わったものだけ通知する（正本は [RealTimeClockAndSchedule](RealTimeClockAndSchedule.md)）。スケジュールごとの `Sleep(1.0)` ループと開始の乱数ずらしは、スケジュールの個数だけ起床が増え、並べた数字が同じ秒に切り替わらなくなるので避ける。
- 途中参加サーバでも経過時間（Elapsed）付きの開始通知でシーケンスを途中から再生する。Action には状態変化の受け口のほかに、途中参加・時刻ジャンプ用の冪等な `ApplyCurrent(Snapshot)` を持たせる。ラウンド境界ではデバイスが初期状態に戻るので、状態を忘れて再送させる。
- デバッグ用の時刻オフセット（「開始 N 分前にする」API）は時計 component が 1 か所で持つ（スケジュールごとに持つと横に並ぶものがずれる）。

### 2. 起点 → 子孫 Action（インタラクト・購入の例）
interactable 派生の起点が、条件（購入済みか）を満たした人に対して子孫の Action 群の `OnInteract(Agent)` を呼ぶ。Action は Print / テレポート等を子 component として足すだけ。
- v43.00 のリリースノート（破壊的変更）によると、basic_interactable の `OnStarted` / StartedEvent は、v42 までは長押しの完了時に呼ばれていたが、v43 から長押しの**開始時**に呼ばれる。完了時の処理を Started 系に書いている場合は `SucceededEvent` へ移す。

### 3. 出来事の単一受け口（ハブ）
- 機能は「何が起きたか」を `<castable>` キー（[EditableDesign](EditableDesign.md) の 2）で受け口に報告するだけ。
- 受け口をワールドに 1 つ置き、子孫のルール entity（キー・送り元前方一致・Required/Disallowed 状態・スコープ付きカウンタ・回数閾値）で判定して同 entity の効果 component を動かす。
- 報告中の連鎖は Queue ＋ Dispatching フラグで再入を防ぎ、1 報告あたりの最大処理数で無限連鎖を打ち切る。
- 分析送信も同じ形: 機能は `SubmitAnalytics(Agent, Key)` を呼ぶだけ、同じ entity の Router がキーのキャスト可否で送信先を選ぶ（送り元 entity で誤受信防止）。

### 4. Manager が公開イベントを出し、プラグインが購読する
- 規約: 各 Manager は `event(tuple(player, id))` を公開する（購入・ポイントの増減・タスクの開始と完了など）。
- ミッション管理は `@editable Missions:[]mission_base`（抽象クラス配列）を持ち、`race` で全ミッションの `Run()` と完了通知を並行に回す。各ミッションは他 Manager の公開イベントを Await して進捗を増やすだけ。他機能側の改修は不要。

## アンチパターン
- 各機能が報酬・分析・ミッションを直接呼ぶ。
- 状態が変わっていないのに毎ティック全 Action に状態変化を送る。

## 関連
- [RealTimeClockAndSchedule](RealTimeClockAndSchedule.md)
- [EditableDesign](EditableDesign.md)
- [SceneEventRouting](SceneEventRouting.md)
