# timer と playable（v43 の標準タイマーと再生インターフェース）

> 要約: 一時停止や倍速ができるカウントダウンを自分で作るのが大変、という人向けに、標準の`timer`と`playable`の使い方と実際の動きを紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（1〜4 は v43.00、5〜7 は v44.10。項目ごとの内訳は「確認したこと」）

## timerでできること
v42までは、時間を数えるには`Sleep`のループか、`GetSimulationElapsedTime()`の差を自分で書くしかありませんでした。一時停止も倍速も巻き戻しも自前です。

`timer`を使うと、これをまとめて任せられます。`timer := class(clock, playable)`は`/Verse.org/Verse`にあり、`playable` / `playable_stop_reason`も同じ所です。どちらも`@available{MinUploadedAtFNVersion := 4300}`と`@experimental`が付いていて、公開はできません。

## 使い方

### 1. 作り方は`ReferenceClock := SecondsSinceEpochClock`
`ReferenceClock:clock`は`@editable`で、既定値がありません。`clock`は`<epic_internal>`のinterfaceなので自作できず、渡せるのは標準の`SecondsSinceEpochClock`だけです。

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

10秒から0秒へ数えて、終わるまで待っています。戻り値の`playable_stop_reason`を見ると、「時間切れ」と「止められた」を分けられます。`SecondsSinceEpochClock.GetSeconds()`は、`GetSecondsSinceEpoch()`と同じ値です（[FrameTimingAndSleep](FrameTimingAndSleep.md)）。

### 2. 実際の動き
| 操作 | 結果 |
|---|---|
| Start 0 → End 1で`Play()` | 0.5秒後に`GetSeconds()`が約0.49。1.0に届くと止まり、`StopEvent`に`Finished`、`IsPlaying`はfalse |
| `PlayRate := 2.0` | 0.5秒で約0.99（倍速） |
| `Pause()` | 値が進まない。`Resume()`で続きから進む |
| `SetSeconds(7.0)` | `GetSeconds()`が7.0になる（途中へ飛べる） |
| `Stop()` | 値が`StartSeconds`に戻り、`StopEvent`に`Explicit` |
| Start 3 → End 2 | 2.5 → 2.0と減って`Finished`（カウントダウンに使える） |

終点に届くと`StopEvent(Finished)`になります。値はフレーム単位で更新されます。終点ちょうどの値を毎フレーム読んで比べるのではなく、終わりは`StopEvent`で受けてください。

`playable_stop_reason`は`enum<open>`（`Explicit` / `Finished`）なので、caseには`_`が必要です。digestのコメントには、2回目の`Play()`は最初からやり直し、`IsPaused`中の`Pause()`と再生していないときの`Stop()`は何もしない、とあります。この部分はまだ試していません。

#### 一時停止を受け付ける場合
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

終わりを待つ枝と、一時停止の要求を待つループの枝をraceさせます。終点に届くとStopEventの枝が勝って、ループの枝はキャンセルされます。

### 3. `@experimental`に注意
v43.00では、timerを使ったコードをBuildAllしても警告2304は出ず、編集セッションでも動きました。ただ、digestでは`@experimental`のままです。

v44.00でも`timer` / `playable`はexperimentalで、公開できないとされています。v43.00で公開時にブロックされるかは、まだ確認していません。公開する島では、`GetSimulationElapsedTime()`の差や`timer_device`を代わりに用意しておきましょう（[ApiBehaviorGotchas](ApiBehaviorGotchas.md)）。

また、実時刻のスケジュールには使わないでください。実時刻は`GetSecondsSinceEpoch()`から毎回計算します（[02_SceneGraphDesign/RealTimeClockAndSchedule](../02_SceneGraphDesign/RealTimeClockAndSchedule.md)）。timerが向いているのは、「ラウンドの中で止めたり倍速にしたりする時間」です。

### 4. `playable`を自分のクラスで実装する
`playable`はinterfaceで、`Play` / `Pause` / `Resume` / `Stop`を実装します。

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

状態の`var<protected> IsPlaying` / `IsPaused`は自分で書き換えて、`<protected>`の`Signalable*Event`をSignalして知らせます。使う側は、publicの`PlayEvent` / `StopEvent`などをAwaitかSubscribeします。自作クラスでSignalした`PlayEvent`と`StopEvent(Explicit)`は、ちゃんと届きました。

自然に終わった場合は、`SignalableStopEvent.Signal(playable_stop_reason.Finished)`してあげます。「protectedのevent＋publicのlistenable」の形は、自分で公開イベントを作るときのお手本にもなります（[CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)）。

4つのメソッドは指定子なし（`:void`）なので、`<transacts>`の関数や失敗コンテキストからは呼べません（[EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)）。

### 5. `timeline_element.Order`で順番を決める
`/Verse.org/Timeline`の`timeline_element`には、v43で`@editable Order:rational`が入りました。同じタイムライン上の要素は、BeginとUpdateがOrderの昇順、Endが降順で呼ばれます。後から始まる要素ほど先に終わる、入れ子の順です。足した順は関係ありません。

`Order`には`int`をそのまま書けます（`Order := 2`）。`2/1`は失敗する可能性がある割り算なので、3512になります。

### 6. 残り秒数と時刻のイベント
v44.10で、timerにAPIが増えました。`GetRemainingSeconds()`は、終点（EndSeconds）までの残り秒数です。このメンバーには`@experimental`が付いていませんが、`timer`自体はexperimentalです。再生方向は考慮しますがPlayRateは考慮せず、終点を越えていると負になります。

次のモノは`@experimental`なので、公開する島では使えない前提です。
- `timer_event_anchor`: `Absolute`（そのままの秒）、`FromTimerStart`（StartSecondsから何秒進んだところ）、`FromTimerEnd`（終点の何秒手前）。Start / Endが変わると一緒に動きます。
- `MakeSecondsEvent(Time)` / `MakeSecondsEvent(Time, Anchor)`: その時刻を通ったときに知らせる`timer_event`を返します。
- `MakeIntervalEvent(?Interval, ?BeginTime, ?BeginAnchor, ?EndTime, ?EndAnchor)`: 範囲の中で一定の間隔ごとに知らせます。`Interval`が負や無限、引数にNaNがある場合は何も知らせません。
- `timer_event`は`cancelable`かつ`listenable`です。タイマーを止めた後も、Cancelするまでタイマーに登録されたままです。

```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 30 秒のラウンド。残り 5 秒で警告し、1 秒ごとに経過を出す
round_timer_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnSimulate<override>()<suspends>:void =
        Match := timer:
            ReferenceClock := SecondsSinceEpochClock
            StartSeconds := 0.0
            EndSeconds := 30.0
            PlayRate := 1.0
        # 終点の 5 秒前に 1 回
        Warning := Match.MakeSecondsEvent(5.0, timer_event_anchor.FromTimerEnd)
        # 1 秒ごと（再生を始めた直後の 0 秒にも届く）
        Tick := Match.MakeIntervalEvent(?Interval := 1.0)
        set Subscriptions = array{Warning.Subscribe(OnWarning), Tick.Subscribe(OnTick)}
        Match.Play()
        Match.StopEvent.Await()
        # Stop しても event はタイマーに残るので、購読と event の両方を Cancel する
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        Warning.Cancel()
        Tick.Cancel()

    OnWarning(Seconds:float):void =
        Print("残り 5 秒（{Seconds}）")

    OnTick(Seconds:float):void =
        Print("{Seconds}")
```
（型チェック済み・v44.10）

30秒のラウンドで、残り5秒で警告して、1秒ごとに経過を出しています。最後は購読とeventの両方をCancelしてください。

0 → 6のtimerと5 → 0のカウントダウンでの動きはこの通りです。

| やったこと | 結果 |
|---|---|
| `MakeSecondsEvent(2.0)`をSubscribe | 再生2.0秒後のフレームで届く。渡される値は`2.0`（その時刻ちょうど） |
| `MakeIntervalEvent(?Interval := 1.0)` | 0・1・2・3… と届く。再生を始めた直後（0）にも1回届き、終点（6）でも届く |
| `Play()`の後で`Cancel()`したevent | 届かない |
| 3.5で`SetSeconds(5.0)` | 間の4.0・4.5のeventは届かない。着地した5.0のeventは次のフレームで届く |
| `MakeSecondsEvent(1.0, FromTimerEnd)`（0 → 6） | 5.0で届く |
| 5 → 0で`MakeSecondsEvent(1.0, FromTimerStart)` | 値4.0（再生1秒後）で届く |
| 5 → 0で`MakeSecondsEvent(1.0)`（Absolute） | 値1.0（再生4秒後）で届く |
| `PlayRate = 2.0`、1秒再生 → 1秒`Pause` → `Resume`で`MakeSecondsEvent(4.0)` | 実時間3秒後に届く（倍速と一時停止がそのまま効く） |
| 終点に着いた後の`GetRemainingSeconds()` | 0.0（`GetSeconds()`は終点の値で止まる） |

届くのは、時刻を過ぎた次のフレームです（約0.03秒遅れ）。渡される値はeventの時刻そのものなので、表示や判定にはその値を使いましょう。

### 7. `timeline`クラス
`/Verse.org/Timeline`の`timeline`は、時系列を扱うクラスです。`@experimental`なので、公開する島では使えない前提にしてください（[PublishCompatibilityRules](PublishCompatibilityRules.md)）。

使う関数は`AddElement`（`<decides>`なので`AddElement[...]`で呼びます）、`GetElements`、`Update(Range)`（`result(void, ?timeline_update_interrupt)`を返します）、`End(Reason)`です。

自分では進まないので、自分のループやティックから`timeline_update_range{PreviousTime, CurrentTime}`を渡して`Update`を呼んであげます。点は`timeline_element_point`で、`Time`が必須（初期化しないと3600）、`Update()`をoverrideします。区間は`timeline_element_span`で、`Begin` / `Update(Range)` / `End(Reason)`をoverrideします。

```verse
# 断片（v44.10 のビルドで通った書き方を短くしたもの）
my_point := class(timeline_element_point):
    Update<override>():?timeline_update_interrupt =
        Print("point")
        false

Run():void =
    TL := timeline{}
    if (TL.AddElement[my_point{Time := 1.0}]):
        R := TL.Update(timeline_update_range{PreviousTime := 0.0, CurrentTime := 2.0})
        if (R.GetSuccess[]) { Print("ok") }
    TL.End(false)
```

点1・2・3と1.5〜2.5の区間を順不同で追加すると、こう動きます。

| やったこと | 呼ばれた順・結果 |
|---|---|
| `Update` 0 → 4 | 点1 → Begin → Update(1.5→2) → 点2 → Update(2→2.5) → End → 点3。足した順ではなく時刻の順 |
| `Update` 4 → 0 | 点3 → Begin → Update(2.5→2) → 点2 → Update(2→1.5) → End → 点1。逆向きも既定で動く |
| 0 → 2、続けて2 → 4 | 区間は呼び出しをまたいで続く。2の点は1回目だけ |
| 区間の途中で`End(false)` | 区間のEndが1回。2回目の`End`では何も呼ばれない |
| 点の`Update`の中で同じtimelineを`Update`（再入） | 内側は成功。外側はそこで止まり、エラーを返す |
| 点の`Update`が`option{timeline_update_interrupt{}}`を返す | そこで止まり、結果はエラー。始まっていた区間のEndは呼ばれない（必要なら`End`を自分で呼ぶ） |
| 範囲の境目 | 2 → 2は時刻2の点を呼ぶ。0 → 1は1の点を呼び、1 → 1.2は呼ばない（始まりは含まず、終わりは含む） |

詳細パネル（componentの`@editable`）では、`timeline`型のフィールドは作られても要素を足せません。`[]timeline_element`もその場では作れません。単独のフィールドに初期値を入れる（`@editable P1:my_point = my_point{Time := 1.0}`）と中の値は編集できたので、開始時に`AddElement[P1]`で足してあげます。

点を`<concrete>`にするには`var Time<override>:float = 0.0`と書きます（`var`が無いと3602）。説明文に`playable_timeline`という名前が出てきますが、v44.10に宣言はありません。

## やりがちな失敗
`ReferenceClock`に渡すclockは自作できません。timerの値を毎フレーム読んで「終点に着いたか」を比べるのではなく、`StopEvent`を待ちましょう。

`StopEvent`のcaseを`Explicit` / `Finished`だけで閉じるのも失敗のもとです。これから公開する島で、代わりを用意せずにtimerに頼るのも避けてください。

## 確認したこと
- 確認済み（v43.00）: 1で作れること、`GetSeconds()`の値、2の表の動き、3の警告が出ず編集セッションで動くこと、4の自作クラスの通知。
- 確認済み（v44.10）: 5の呼ばれる順（編集セッションとdigestの説明）。6と7の表の動き（ビルド・digest・編集セッション）。7の単独フィールドの初期値を編集できること。
- 片側だけ確認（v44.10）: 詳細パネルで`timeline`の要素を足せないこと。
- digestの宣言・説明: `clock`が`<epic_internal>`であること、`GetRemainingSeconds()`の細かい条件、`timer_event`の登録。公開できないのはv44.00のリリースノートです。
- 未検証: 2回目の`Play()`などのdigestのコメントの動きと、v43.00で公開時にブロックされるか。

## 関連
- [FrameTimingAndSleep](FrameTimingAndSleep.md)
- [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [ApiBehaviorGotchas](ApiBehaviorGotchas.md)
- [02_SceneGraphDesign/RealTimeClockAndSchedule](../02_SceneGraphDesign/RealTimeClockAndSchedule.md)
