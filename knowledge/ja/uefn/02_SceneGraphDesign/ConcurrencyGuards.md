# 非同期処理の防御パターン（世代番号・何度呼んでもよい入口・1 か所への集約・race / defer）

> 要約: 「N秒後に閉じる」処理が開き直した画面まで閉じる、通知が二重に来る、といった非同期の困りごとを防ぐ形をまとめました。
> 対象: UEFN v43.00

非同期の処理は、思わぬ順番で動いて状態を壊すことがあります。

たとえば「N秒後に閉じる」をspawnした直後にHideしてShowすると、古いSleepが終わったときに新しい表示を閉じてしまいます。撃破を検知する場所が2つあれば通知は二重になりますし、SignalがAwaitより先に来れば取りこぼします。

## 防ぎ方

### 1. 世代番号で古い遅延処理を無効にする
開始のたびに番号を進めて、待ちが終わったときに番号が一致する場合だけ実行します。書き方は[01_VerseLanguage/SpawnGenerationGuard](../01_VerseLanguage/SpawnGenerationGuard.md)を見てください。

自動で閉じるUI、入場直後の猶予の解除、アニメーションが終わったあとに姿勢を戻す処理、使い回している演出entityの上書きも同じ形です。作業中のフラグは、`logic`の代わりに`?int`（世代番号）にします。

#### 使用例: 開き直しに強い自動クローズ

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

auto_close_component<public> := class<final_super>(component):
    @editable
    CloseAfterSeconds<public>:float = 3.0

    var Generation<private>:int = 0
    var IsOpen<private>:logic = false

    Show<public>():void =
        set Generation += 1
        set IsOpen = true
        spawn{CloseLater(Generation)}

    Hide<public>():void =
        # 番号を進めると、待っている古いタスクは何もしなくなる
        set Generation += 1
        set IsOpen = false

    CloseLater<private>(MyGeneration:int)<suspends>:void =
        Sleep(CloseAfterSeconds)
        if (MyGeneration = Generation, IsOpen?):
            Hide()
            Print("closed")

    OnSimulate<override>()<suspends>:void =
        Show()
        Sleep(1.0)
        Hide()
        Show()

    OnEndSimulation<override>():void =
        # spawn したタスクは component より長く残るので、終わりにも番号を進める
        set Generation += 1
        (super:)OnEndSimulation()
```
（型チェック済み・v44.10）

`Hide`して`Show`し直すと番号が進むので、最初の`CloseLater`は待ちが終わっても何もせず終わります。番号を見ないと、古いタイマーが新しい表示を閉じてしまいます。

### 2. 1回だけ動かす処理は1つの関数に集める
検知の経路が複数ある場合は、`RecordElimination(Agent)`のような1つの関数に集めて、登録済みなら無視します。二重の開始や終了は、状態のenum（Idle / Running）で防ぎます。

終了処理は、1つの関数と「終了済み」のフラグにします。開始の条件が成り立ったままでも、終了後にもう一度動かないようにするためです。フラグを解除するのは、状態を手で戻したときだけです。

### 3. 何度呼んでも同じ結果になる入口にする
状態タグ、チーム、音、HUDのような共有の状態は、1つのcomponentがまとめて管理します。自作の`Enter` / `Leave`のような出入り口は、何度呼んでも同じ結果にしてください。

プレイヤーを別の場所へ連れ出す機能はLeaveを呼び、戻すときはEnterを呼ぶだけです。戻り先は覚えておかず、いつもデフォルトの状態へそろえ直します。管理するcomponentが置かれていない場合の代わりの処理（チームだけ戻す）も用意しておきましょう。

### 4. Awaitの前に今の状態を確認する
```verse
# IsAllReady・AgentsUpdatedEvent は呼ぶ側の component が持つ
AwaitReady()<suspends>:void =
    loop:
        if (IsAllReady[]) then break      # 先に確認
        AgentsUpdatedEvent.Await()
```

先に条件を見てから待つので、Signalを取りこぼしても先へ進めます。カウントダウンの場合は`race: CountDown() / loop{ AgentsUpdatedEvent.Await(); if (not IsAllReady[]) then break }`とすると、条件が崩れた時点で中断して数え直しになります。

### 5. raceとdeferで終わり方を1つにまとめる
```verse
# Setup・Cleanup・Await 系は呼ぶ側の component が持つ。RunSession は spawn か suspends の関数から呼ぶ
RunSession(P:player)<suspends>:void =
    Setup(P)
    defer:
        Cleanup(P)
        set InProgress = false
    AwaitSessionEnd(P)

# race は defer と別の関数に置く
AwaitSessionEnd(P:player)<suspends>:void =
    race:
        RunLoop(P)
        AwaitEliminated(P)
        AwaitLeft(P)
        AwaitExitButton(P)
        ForceExitEvent.Await()
```

撃破、退出、終了ボタンのどれで終わっても、Cleanup（停止の解除・シーケンス停止・HUDを隠す・ボタンの再有効化）が実行されます。多重開始を防ぐスロットのロックも、`defer`で解放してあげましょう。

`race`を`RunSession`に直接書くと、Verse VMを使わないセッションでは、`RunSession`が途中で止められたときに`defer`が実行されません（[deferによる後片付けの一元化](../01_VerseLanguage/DeferCleanup.md)の4）。

### 6. 「状態が戻らない」前提の判定は避ける
「まだ開始していない間だけ表示する」のような判定は、2回目以降に壊れます。実際の再生状態を見るほうが安全です。

### 7. 同時に来たトリガーは短い時間で集める
同時に来たトリガーは保留のキューに積みます。数フレームほどの短い時間のあとで一覧を取り、優先度がいちばん高いものだけを実行します。

### 8. componentの並び順に頼らずに読む
別のcomponentが加算する値を、その前後で読みたいときがあります。その場合は`Sleep(0.0)`で1ティック待ってから読みましょう（[01_VerseLanguage/FrameTimingAndSleep](../01_VerseLanguage/FrameTimingAndSleep.md)の1）。

## やりがちな失敗
spawnした遅延処理が、何も確かめずに状態を書き換えてしまうことです。重複チェックを受け手がそれぞれ実装するのも避けて、1つの関数に集めましょう。SignalをAwaitするだけで、今の状態を見ないのも危ないです。

## 関連
- [01_VerseLanguage/SpawnGenerationGuard](../01_VerseLanguage/SpawnGenerationGuard.md)
- [通知の順序と「受け付けたら完了する」決まり](EventOrderingAndCompletionContract.md)
- [初期化で取ってよいもの・再構築で古くなる参照・定期的な確認](InitializationAndSelfHealing.md)
