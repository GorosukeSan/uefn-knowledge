# timer と playable（v43 の標準タイマーと再生インターフェース）

> 要約: v43.00 で入った `timer`（`clock` + `playable`）の作り方と実機での挙動（終点で `StopEvent(Finished)`、PlayRate、Pause / Resume、SetSeconds、Stop で開始値に戻る、Start > End でカウントダウン）と、`playable` を自作クラスで実装する書き方。ラウンド内の一時停止できるカウントダウンや、再生・停止を持つ自作オブジェクトを書くときに読む。公開は不可（v44.00 のリリースノートで experimental のまま）。
> 対象: UEFN v43.00 ／ 確かさ: 確認済み（v43.00）

## 問題 / 背景
- v42 までは、時間を数えるには `Sleep` のループか `GetSimulationElapsedTime()` の差を自分で書くしかなかった。一時停止・倍速・巻き戻しも自前だった（`timer` / `playable` / `clock` は v42 までは無かった）。
- v43 の digest では `timer := class(clock, playable)` が `/Verse.org/Verse` に、`playable` / `playable_stop_reason` が同じ所にある。どちらも `@available{MinUploadedAtFNVersion := 4300}`・`@experimental`。
- `ReferenceClock:clock` は `@editable` で既定値が無く、何を渡せば作れるかが digest からは分からなかった。

## 解決策
### 1. 作り方: `ReferenceClock := SecondsSinceEpochClock`
`clock` は `<epic_internal>` の interface で自作できない（digest の宣言）。渡せるのは標準の `SecondsSinceEpochClock` だけで、これで作れる（確認済み（v43.00））。
```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }

# 10 秒から 0 秒へ数えるタイマーを作り、終わるまで待つ
countdown_runner<public> := class:
    # suspends の文脈（例: component の OnSimulate）から呼ぶ
    RunCountdown<public>()<suspends>:playable_stop_reason =
        Countdown := timer:
            ReferenceClock := SecondsSinceEpochClock
            StartSeconds := 10.0   # Start > End ならカウントダウン
            EndSeconds := 0.0
            PlayRate := 1.0
        Countdown.Play()
        # 終点に届くと Finished、途中で Stop() されると Explicit が返る
        Countdown.StopEvent.Await()

    # 呼んだ側: 戻り値で「時間切れ」と「止められた」を分ける
    RunRound<public>()<suspends>:void =
        Reason := RunCountdown()
        case (Reason):
            playable_stop_reason.Finished => Print("時間切れ")
            playable_stop_reason.Explicit => Print("途中で止められた")
            _ => {}   # enum<open> なので、後から増えた値のために _ が要る
```
（型チェック済み・v44.00）
- `SecondsSinceEpochClock.GetSeconds()` は `GetSecondsSinceEpoch()` と同じ値（確認済み（v43.00）。→ [FrameTimingAndSleep](FrameTimingAndSleep.md)）。

### 2. 実機で確かめた挙動（v43.00）
| 操作 | 結果 |
|---|---|
| Start 0 → End 1 で `Play()` | 0.5 秒後に `GetSeconds()` が約 0.49。1.0 に届くと止まり、`StopEvent` に `Finished`、`IsPlaying` は false |
| `PlayRate := 2.0` | 0.5 秒で約 0.99（倍速） |
| `Pause()` | 値が進まない。`Resume()` で続きから進む |
| `SetSeconds(7.0)` | `GetSeconds()` が 7.0 になる（途中へ飛べる） |
| `Stop()` | 値が `StartSeconds` に戻り、`StopEvent` に `Explicit` |
| Start 3 → End 2 | 2.5 → 2.0 と減って `Finished`（カウントダウンに使える） |
- 値はフレーム単位で更新されるので、終点ちょうどの値を毎フレーム読む作りにはしない。終わりは `StopEvent` で受ける。
- `playable_stop_reason` は `enum<open>`（`Explicit` / `Finished`）。case には `_` を書く。
- 仕様コメント（digest）: 2 回目の `Play()` は最初からやり直す、`IsPaused` 中の `Pause()` と再生していないときの `Stop()` は何もしない。未検証（実機では試していない）

#### 一時停止を受け付ける場合
終わりを待つ枝と、一時停止の要求を待つループの枝を race させる。終点に届くと StopEvent の枝が勝ち、ループの枝はキャンセルされる。
```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

pausable_countdown_component<public> := class<final_super>(component):
    # 止める・再開する側（メニューの処理など）が Signal する
    PauseRequested<public>:event() = event(){}
    ResumeRequested<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        Countdown := timer:
            ReferenceClock := SecondsSinceEpochClock
            StartSeconds := 30.0
            EndSeconds := 0.0
            PlayRate := 1.0
        Countdown.Play()
        race:
            Countdown.StopEvent.Await()        # 終点に届くか Stop() されると、この枝が勝つ
            HandlePauseRequests(Countdown)     # 終わらないループ。負けるとキャンセルされる
        Print("カウントダウン終了")

    HandlePauseRequests(Countdown:timer)<suspends>:void =
        loop:
            PauseRequested.Await()
            Countdown.Pause()
            ResumeRequested.Await()
            Countdown.Resume()
```
（型チェック済み・v44.00）

### 3. `@experimental` の扱い
- v43.00 では、timer を使ったコードを BuildAll しても警告 2304 は出ず、編集セッションでも動いた（確認済み（v43.00））。
- ただし digest では `@experimental` のまま。v44.00 のリリースノートでは、`timer` / `playable` は experimental のままで公開できないとされている（リリースノート（v44.00））。v43.00 でも公開時にブロックされるかは未確認（未検証）。公開する島では、非 experimental の手段（`GetSimulationElapsedTime()` の差、`timer_device`）を用意しておく（→ [ApiBehaviorGotchas](ApiBehaviorGotchas.md)）。
- 実時刻のスケジュールには使わない。実時刻は `GetSecondsSinceEpoch()` から毎回計算する（→ [02_SceneGraphDesign/RealTimeClockAndSchedule](../02_SceneGraphDesign/RealTimeClockAndSchedule.md)）。timer が向くのは「ラウンドの中で止めたり倍速にしたりする時間」。

### 4. `playable` を自作クラスで実装する
`playable` は interface で、`Play` / `Pause` / `Resume` / `Stop` を実装する。状態は `var<protected> IsPlaying` / `IsPaused` を自分で書き、通知は `<protected>` の `Signalable*Event` を Signal する。購読側は public の `PlayEvent` / `StopEvent` などを Await / Subscribe する。自作クラスで Signal した `PlayEvent` と `StopEvent(Explicit)` は購読側に届いた（確認済み（v43.00））。
```verse
using { /Verse.org/Verse }

my_playable<public> := class(playable):
    Play<override>():void =
        set IsPlaying = true
        set IsPaused = false
        SignalablePlayEvent.Signal()
    Pause<override>():void =
        if (IsPlaying?, not IsPaused?):
            set IsPaused = true
            SignalablePauseEvent.Signal()
    Resume<override>():void =
        if (IsPaused?):
            set IsPaused = false
            SignalableResumeEvent.Signal()
    Stop<override>():void =
        if (IsPlaying?):
            set IsPlaying = false
            set IsPaused = false
            SignalableStopEvent.Signal(playable_stop_reason.Explicit)
```
（型チェック済み・v44.00）
- 自然に終わったときは `SignalableStopEvent.Signal(playable_stop_reason.Finished)`。
- 「protected の event ＋ public の listenable」の形は、自作の公開イベントの手本になる（→ [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)）。
- 4 つのメソッドは指定子なし（`:void`）。`<transacts>` の関数や失敗コンテキストからは呼べない（→ [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)）。

### 5. `timeline_element.Order`（v43 で追加）
`/Verse.org/Timeline` の `timeline_element` に `@editable Order:rational` が入った。同じタイムライン上の要素の Begin / Update は Order の昇順、End は降順で呼ばれる（digest の説明）。後から始まる要素ほど先に終わる、入れ子の順になる。実機では試していない（未検証）。

## アンチパターン
- `ReferenceClock` に渡す clock を自作しようとする（`clock` は `<epic_internal>`）。
- timer の値を毎フレーム読んで「終点に着いたか」を比べる（`StopEvent` を待つ）。
- `StopEvent` の case を `Explicit` / `Finished` だけで閉じる（`enum<open>` なので `_` が要る）。
- これから公開する島で、代替を用意せずに timer に依存する。

## 関連
- [FrameTimingAndSleep](FrameTimingAndSleep.md)
- [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [ApiBehaviorGotchas](ApiBehaviorGotchas.md)
- [02_SceneGraphDesign/RealTimeClockAndSchedule](../02_SceneGraphDesign/RealTimeClockAndSchedule.md)
