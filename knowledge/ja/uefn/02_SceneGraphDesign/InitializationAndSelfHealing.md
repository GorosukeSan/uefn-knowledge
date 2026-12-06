# 初期化で取ってよいもの・再構築で古くなる参照・定期見張り

> 要約: OnBeginSimulation / OnSimulate で取ってよいのは自分の entity と子孫だけ。他の entity・親・Playspace・デバイス参照はラウンド開始後に取り、取得済みかを option で持つ。Push やラウンド再開で simulation が作り直されると保持中の参照が古くなるので、登録は自分の終了時に自分の分だけ外す。取りこぼしは定期見張りで自己修復する。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（ビルド・MCP のセッション内確認・ログ。実機のプレイ確認は一部のみ）

## 問題 / 背景
- component の `OnBeginSimulation` は兄弟・他の entity の準備を待たない（[ComponentLifecycle](ComponentLifecycle.md) の 3）。初期化時に他の entity を探して失敗し、黙って止まる component が出る。
- セッション寿命のストアやモジュール変数が component / widget を保持し続けると、Push やラウンド再開で simulation が作り直されたとき、消えた参照を使って NULL のエラーになる。
- 参加・退出の取りこぼしは網羅しきれない。

## 解決策

### 1. 初期化で取ってよいのは自分の entity と子孫だけ
- `OnBeginSimulation` / `OnSimulate` でしてよいのは、自分の entity（と子孫）から情報を取ること。Find 系・親・Playspace・デバイス参照は、ラウンド開始後（ラウンド開始のイベント）まで待つ。
- 他の entity から取ったものは「取得済みか」を option で持ち、使う前に確認する。まだなら取り直すか、ログを残す。
- この規約をレビューの点検項目にして、該当する component をラウンド開始待ちへ移す（ビルドで確認（v43.12））。待ち方の一般形は [ComponentLifecycle](ComponentLifecycle.md) の 4。

### 2. 待ちつつ失敗を一覧に残す共通部品
- 依存先の component が見つかるまで待ちつつ、待っている間はログを出す関数（例: 自作の `AwaitWorldComponent`）と、失敗を一覧に残す関数（例: 自作の `ReportInitFailure`）を共通に置く。MCP から一覧を読む道具も付ける。
- 黙って止まるのを防げ、通しテストで 0 件を判定基準にできる。

### 3. 再構築で古くなる参照: 登録は「自分の終了時に自分の分だけ」外す
- セッション寿命のストアやモジュール変数が component / widget を保持していると、Push やラウンド再開で simulation が作り直されたとき、消えた参照を使って NULL エラーになる。他の entity の component はラウンドごとに取り直す。
- 共有の守り（再構築時に破棄する helper）で一括修正すると副作用が出ることがある: 受け口への登録が、登録した直後に捨てられてイベントが全て落ちる。
- 外し方は「自分の simulation 終了時に自分の登録だけ外し、新しいものが開始時に上書きする」。

### 4. spawn したタスクは owner が消えても動く
- 実行時エラーの共通原因は、spawn した非同期処理が component・entity の破棄後も続いて触ること（寿命で消える演出の縮小、対象の追跡、デバッグ表示の再描画ループなど）。
- 対策: (1) 待ちのあと、毎フレームの処理の前に `IsInScene` を確認する。(2) アイテムが外れたあとも spawn した処理が component の一覧を触るなら、`OnEndSimulation` で終了印を立て、処理を終了待ちの関数（例: 自作の `AwaitSimulationEnd`）と `race` する。(3) `OnBeginSimulation` から spawn したループは component の終了後も動いて "not valid (pending kill)" になる。`OnSimulate` で回す。
- 中断される `suspends` は引数に渡せないので、小さなラッパー関数を書く。シーンを出入りする entity は「終了済み」フラグを開始時にリセットする。

### 5. 定期見張り（ウォッチドッグ）で自己修復する（ビルドで確認（v43.12）。実機は未確認）
- 「起きない」対策だけでなく「起きたときの自己修復」を入れる。ラウンド中 2 秒ごとに「あるべき状態」と比べて直す: 島にいるのに未登録、登録ありで不在、HUD 未表示、キャラクター初出現で入力の対応付けを付け直す、退出者の `[player]` map の掃除など。
- 直したらログに残し、元の取りこぼしを探す手がかりにする。ラウンドの世代番号（serial）で止める。再 Add で入力を乱すおそれがある処理は、周期でなくキャラクター出現などのきっかけだけで行う。
- 正常でない外れ方の検証は、移動だけで再現できる。例: 区画の外へ外れた人は、そこでダメージが通らず倒されないので状態が残り、敵 NPC が追って詰まることがある。外れ検知で、区画ごとの開始地点へ短時間で戻す処理を足す（実機では未確認）。

## アンチパターン
- 初期化時に他の entity を探して 1 回だけ試し、失敗したら黙る。
- セッション寿命のストアを、再構築で作り直されても使い続ける。
- 登録をまとめて捨てて、新しい登録まで消す。
- spawn したループが、owner の終了後も component を触る。

## 関連
- [ComponentLifecycle](ComponentLifecycle.md)
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [ConcurrencyGuards](ConcurrencyGuards.md)
