# ライフサイクルの層分けと「必ず通る 1 本の終端」

> 要約: 複数段のゲーム（プレイ 1 回 > シーケンス > ラウンド）では、フックを層ごとに分けて実態どおりに命名し、終了処理はクリア・全滅・中断のすべてで必ず発火する終端イベント 1 本に載せる。報酬二重付与・状態の持ち越しを防ぐ。
> 対象: UEFN v43.00 ／ 確かさ: 未検証

## 問題 / 背景
- ラウンドループのたびに Begin が呼ばれ、「プレイ 1 回のセットアップ」と思っていたフックが実際はラウンドごとに走っていた（命名が実態と違った）。
- 全滅時は中断（Abort）経路でシーケンスの「次へ」を通らないため、シーケンスの続きに置いた後始末が走らなかった。
- 最終ラウンド中の全滅で「現在ラウンド ≥ 最大」が成り立ち、クリア扱いになった。

## 解決策

### 1. 3 層 × 2 系統のフック
| 層 | 参加者単位 | 全体 1 回 | 配り手 |
|---|---|---|---|
| プレイ 1 回 | `SetupPlay(Agent)` | `OnSetupPlay()` | ゲーム本体が全子孫アクションへ |
| シーケンス | `SetupSequence(Agent)` | `OnSetupSequence()` | 各シーケンスが自分配下のアクションだけへ |
| ラウンド | `SetupRound(Agent)` | `OnRunRound()<suspends>` | ラウンド本体 |
- ラウンド本体は `race: OnRunRound() / EndRoundEvent.Await()` で打ち切り可能にする。
- 終了は `EndRound`（正常）と `AbortRound`（中断）に分ける。
- action を継承しない component（HUD 等）には setup / cleanup 専用イベントを SendDown する。

### 1b. 「このラウンドの間だけ有効」な配置物は収集して直接駆動
開始地点・壁メッシュなどラウンド限定の配置物は、基底 `round_condition_component`（`ApplyRound` / `ResetRound`）の派生にしてゲーム領域のどこにでも置けるようにする。ゲーム本体の兄弟に置かれるもの（SendDown が届かない）があるため、本体が**ゲーム領域ルートの子孫から集めて直接呼ぶ**。非表示時は Collidable / Queryable も切り、プレイ終了で配置時状態へ戻す。`castable_subtype` 引数で種類別に絞る関数も用意する。

### 2. シーケンスの遷移はクラスで表す
```verse
# 断片
sequence_route<public> := class<abstract>{}
route_reset<public> := class(sequence_route){}          # 同じシーケンスをもう一度（ラウンドループ）
route_next<public> := class(sequence_route):
    Sequence<public>:castable_subtype(sequence_component)
route_finish<public> := class(sequence_route){}

NextSequence<public>():sequence_route = route_finish{}   # 各シーケンスが override
```
- 状態 enum（Idle / Running / Aborted）で「外部からの正常打ち切り End」と「次へ遷移させない Abort」を区別。
- 基底の本体は `Sleep(Inf)` を既定にし、override 忘れで即終了しない。

### 3. 終了処理は必ず発火する終端イベント 1 本
```verse
# 断片
FinishPlay(Reason:end_reason):void =
    if (not PlayActive?) then return
    set PlayActive = false
    Entity.SendDown(play_result_event{Reason := Reason, Stats := Stats})  # 結果・cleanup を先に配る
    set Participants = array{}      # 配った「後」に空にする
    set Stats = map{}
```
- クリア判定は「終了理由が Cleared のときだけ」。ラウンド番号から推測しない。
- `PlayActive` で 1 プレイ 1 回を担保し、報酬側は重複チェックしない（受け手は集約点を信頼する）。

### 4. 終了判定は「アクティブな参加者 0 人」に一本化
- 退出と撃破の両契機で「撃破されて観戦中でない参加者」が 0 なら終了（残りがいれば GameOver、誰もいなければ Aborted）。
- 数の比較（撃破者数 ≥ 参加者数）は使わない。退出者が片方のリストにだけ残り誤判定する。
- 入場直後のクラス変更等で一度リスポーン → 撃破通知が飛ぶため、入場待ち＋猶予秒の間は撃破を数えない。
- 判定は退出・撃破時にだけ行い、分散させない（個別アクションに持たせない）。

### 5. デバッグ操作も通常の終了経路を走らせる
「ラウンド +1」は現在ラウンドを書き換えず、残り出現 0 ＋出ている敵を撃破して通常の終了経路を走らせる。退出ボタンも検証済みの切断経路へ寄せ、新しい掃除経路を作らない。

### 6. 終了演出待ちのハンドシェイク
終了通知の配信中だけ `HoldExit()` を受け付け、呼ばれたら Result 状態で参加者を残し、結果側が `ReleaseExit()` で解放。誰も呼ばなければ従来どおり即復帰。本体は結果の中身を知らない。集計は配信直後に消されるので受け手はその場で写し取る。

### 7. 終了・掃除のチェックリスト
- (a) 参加者リスト・統計を次プレイに持ち越していないか（結果配信の後で空にする）。
- (b) 敵の掃除で固定ダメージを与えて撃破扱いになっていないか（先に進行中フラグを下ろし、体力＋シールド＋1 をインスティゲータなしで）。
- (c) 生成した敵は戻り値の agent だけを登録しているか（共有の SpawnedEvent を購読すると他アクションの敵が混ざる）。
- (d) 設定不備の分岐が Print して return するだけで `Sleep(Inf)` 待機から抜けられなくなっていないか（Abort かタイムアウトを用意）。
- (e) 状態に依存する通知（準備 OK 案内など）に状態ガードがあるか（退出時に全員へ再通知したバグ）。

### 8. 最終値は正常終了フックで送る
カウントダウン表示を `Sleep(1.0)×5`、本体を `Sleep(5.0)×1` で回すと、分割側が数フレーム遅れて最後の「0」が送られないことがある。最終値はループ内ではなく正常終了コールバックで 1 回だけ送る（中断では送らない）。未検証（コード読みからの推測）。同じ内容が [01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md) の 3 にある。

### 9. 一時無効化は起点 1 か所の @editable スイッチで
未完成機能の停止は、以降の処理すべての起点（入場条件など）1 か所に `@editable Enabled` を置く。削除ではなくスイッチにし、外し方を記録する。

## アンチパターン
- 後始末を「シーケンスの続き」や各アクションの末尾に置く。
- ラウンド番号や配列長の比較で終了理由を推測する。
- デバッグ機能が状態を直接書き換える。

## 関連
- [01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md)
- [GameLoopStepPattern](GameLoopStepPattern.md)
- [SceneEventRouting](SceneEventRouting.md)
