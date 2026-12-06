# 非同期処理の防御パターン（世代番号・冪等な入口・集約点・race / defer）

> 要約: spawn した遅延処理・複数経路の通知・中断可能な進行が状態を壊さないようにするための定型。世代番号、1 回だけの集約点、冪等な入口、Await 前の状態確認、race ＋ defer。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計パターン。API 名は v43.00 の digest の宣言と照合した）

## 問題 / 背景
- 「N 秒後に閉じる」を spawn した直後に Hide → Show すると、古い Sleep が明けて新しい表示を閉じる。
- 撃破検知の経路が 2 つあり、通知が二重になる。
- Signal が Await より先に来て取りこぼす。

## 解決策

### 1. 世代番号で古い遅延処理を無効化
- 書き方は [01_VerseLanguage/SpawnGenerationGuard](../01_VerseLanguage/SpawnGenerationGuard.md)（開始のたびに番号を進め、起床時に一致するときだけ実行）。
- 自動クローズ UI、入場直後の猶予解除、アニメ終了後の姿勢戻し、演出 entity プールの上書きで同じ形。
- 作業中フラグは logic ではなく `?int`（世代番号）にする。

### 2. 1 回だけを保証する集約点
- 複数の検知経路は `RecordElimination(Agent)` のような 1 関数に集約し、登録済みなら無視。
- 二重開始・二重終了は状態 enum（Idle / Running）で防ぐ。
- 終了処理は 1 関数＋「終わった扱い」フラグ。開始条件が成立したままでも終了後に再発火しないようにし、状態を手で戻したときだけフラグを解除する。

### 3. 冪等な入口
共有の状態（状態タグ・チーム・音・HUD）を 1 component が一元管理し、入る・出るの入口（例: 自作の `Enter` / `Leave`）は何度呼んでも同じ結果にする。連れ出す機能は Leave、戻すときは Enter を呼ぶだけ。戻り先を記憶せず、常に既定状態へ揃え直す。管理する component が未配置のときのフォールバック（チームだけ戻す）も持つ。

### 4. Await の前に現在状態を確認する
```verse
# 断片（IsAllReady・AgentsUpdatedEvent は呼ぶ側の component が持つ）
AwaitReady()<suspends>:void =
    loop:
        if (IsAllReady[]) then break      # 先に確認
        AgentsUpdatedEvent.Await()
```
カウントダウンは `race: CountDown() / loop{ AgentsUpdatedEvent.Await(); if (not IsAllReady[]) then break }` で、条件が崩れたら中断・数え直し。

### 5. race ＋ defer で中断経路を一元化
```verse
# 断片（Setup・Cleanup・Await 系は呼ぶ側の component が持つ。RunSession は spawn か suspends の文脈から呼ぶ）
RunSession(P:player)<suspends>:void =
    Setup(P)
    defer:
        Cleanup(P)
        set InProgress = false
    race:
        RunLoop(P)
        AwaitEliminated(P)
        AwaitLeft(P)
        AwaitExitButton(P)
        ForceExitEvent.Await()
```
どの経路で終わっても Cleanup（停止解除・シーケンス停止・HUD 非表示・ボタン再有効化）が走る。多重開始防止のスロットロックも defer で解放する。

### 6. 「状態が戻らない」前提の判定は避ける
「未開始の間だけ表示」のような判定は 2 回目以降に壊れる。実際の再生状態を見る方が堅い。

### 7. 同時発火の裁定は短い窓で集める（アイデア）
同時に来たトリガーを保留キューに積み、短い窓（例えば数フレーム）の後でスナップショットを取り、優先度最大だけ実行する。

### 8. component 並び順に依存しない読み取り
別 component の加算と前後する値は `Sleep(0.0)` で 1 ティック後に読む（[01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md) の 1）。

## アンチパターン
- spawn した遅延処理が無条件に状態を書き換える。
- 受け手側で重複チェックを各自実装する（集約点を作る）。
- Signal を Await するだけで現在状態を見ない。

## 関連
- [01_VerseLanguage/SpawnGenerationGuard](../01_VerseLanguage/SpawnGenerationGuard.md)
- [EventOrderingAndCompletionContract](EventOrderingAndCompletionContract.md)
- [InitializationAndSelfHealing](InitializationAndSelfHealing.md)
