# event と task の意味（Signal はためておかれない）

> 要約: Signalしたはずなのに相手の処理が再開しない、というときのページです。`event(t)`は通知をためておく箱ではないので、誰もAwaitしていないときのSignalは消えます。応答を待つ書き方と、`task(t)`をAwaitするときの注意を紹介します（AwaitループとSubscribeは[自前eventの待ち方](CustomEventsAndAwaitLoops.md)）。
> 対象: UEFN v43.00

## よくある困りごと
「先にSignalして、相手が後からAwaitする」順番になると、通知は失われて、待っている側はずっと待ち続けます。Awaitループで処理をしている間（次のAwaitに戻る前）に来たSignalも、待っているタスクがないので消えます。

また、1回のSignalでは、それまでにAwaitしていたタスクがすべて再開します。「1つだけ再開させる」という使い方はできません。

### 1. Signalはためておかれない
誰もAwaitしていないときのSignalは捨てられます。取りこぼしてはいけない通知は、状態（変数）に記録してからSignalして、待つ側は再開したときに状態を読むようにしましょう。[自前eventの待ち方](CustomEventsAndAwaitLoops.md)の4にある「実行中に来た要求は自然に無視される」は、この性質を利用しています。

`Signal`の最中に新しく`Await`したタスクは、そのSignalでは再開せず、次のSignalまで待ちます。v43以降は、Subscribeしたコールバックも`signalable.Signal`の中で同期的に呼ばれるので、`Signal`の直後にはコールバックが書いた値が見えます。

digestの説明では、1回の`event.Signal`は、それより前にAwaitしたタスクをすべて、待った順に並行して再開します。各タスクは次の待ちまで走ってから、次のタスクに譲ります。Book of Verseには「1回のSignalで再開するのは1つ」という記述がありますが、v43.00のセッションでは、`event()`をAwaitしている3つのtaskが1回のSignalですべて再開しました。

要求を1件ずつ順番に処理したい場合（ワークキュー）は、要求を配列に追加して、待っている1つのタスクが順に取り出す形にしてください。

待っている処理の中から、同じeventをもう一度Signalする作りは避けましょう（別のeventを経由して戻る場合も同じです）。Signalの連鎖でループする原因になります。UEFNの外のVerse実行環境で試すと、同じSignalで再開したほかのタスクはまだ次のAwaitに戻っていないため、重ねて送ったSignalを受け取れませんでした。

### 2. 応答を待つときは、先に待ち始める
spawnの中身は、最初の中断点まではその場で（呼び出し元が先に進む前に）実行されます。そのため`spawn{Reply.Await()}`を先に書いておけば、RequestをSignalする前に待ちの状態になっています。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 問い合わせと応答を event 2 つで組む component
price_query_component<public> := class<final_super>(component):
    RequestEvent<public>:event(int) = event(int){}
    ReplyEvent<public>:event(int) = event(int){}

    OnSimulate<override>()<suspends>:void =
        branch:
            AnswerRequests()       # 応答側。OnSimulate を抜けるとキャンセルされる
        Price := Ask(3)            # 問い合わせ側: 戻り値が応答の値
        Print("値段: {Price}")

    # 先に待ち始めてから Signal する
    Ask(Count:int)<suspends>:int =
        Pending := spawn{ReplyEvent.Await()}   # spawn は最初の待機までその場で走る
        RequestEvent.Signal(Count)
        Pending.Await()                         # task の Await は結果の値を返す

    AnswerRequests()<suspends>:void =
        loop:
            Count := RequestEvent.Await()
            ReplyEvent.Signal(Count * 100)
```
（型チェック済み・v44.00）

「spawnした処理が呼び出し元より遅れて走る」ように見えるのは、最初の待機より後の部分の話です（→ [spawnした遅延処理を世代番号で無効化する](SpawnGenerationGuard.md)の4）。最初の待機より前は、呼び出し元と同期して実行されます。

### 3. 送る側と受ける側の権限を型で分ける
`event(t)`は`awaitable(t)`と`signalable(t)`（v43以降は`listenable(t)`も）を実装しています。受ける側には`awaitable(t)`か`listenable(t)`、送る側には`signalable(t)`として渡してあげると、受ける側からSignalするような間違いは3506になります。どれも標準モジュールにある型なので、同じ名前を自分で宣言すると、どちらを指すのか決まらずエラーになります。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Concurrency }

counter_component<public> := class<final_super>(component):
    # 外には出さない。渡す相手ごとに型で権限を絞る
    ValueChanged<private>:event(int) = event(int){}

    OnSimulate<override>()<suspends>:void =
        branch:
            Listen(ValueChanged)     # 受け取る側には awaitable(int) として渡す（Signal できない）
        Produce(ValueChanged)        # 送る側には signalable(int) として渡す（Await できない）

    Listen(Source:awaitable(int))<suspends>:void =
        loop:
            Value := Source.Await()
            Print("{Value}")

    Produce(Target:signalable(int))<suspends>:void =
        for (Value := 1..3):
            Sleep(1.0)
            Target.Signal(Value)
```
（型チェック済み・v44.00）

`awaitable`は`/Verse.org/Concurrency`にあるので、そのusingが必要です。

外に公開するイベントを、外からSignalできないようにしたいときは`MakeProxyListenable`を使います（→ [自前eventの待ち方](CustomEventsAndAwaitLoops.md)の3）。proxyのAwaitやSubscribeは、元のeventと同じタイミングで値を受け取ります。

### 4. `task(t)`
`task(t)`は`spawn`からしか手に入りません（`T:task(int) = spawn{Compute()}`）。1つのtaskは複数の場所からAwaitでき、完了すると先に待った順に再開します。完了した後のtaskにAwaitしても同じ値がすぐ返るので、何度呼んでも大丈夫です。

注意したいのは、キャンセルされる可能性があるtaskを直接Awaitしないことです。Book of Verseには、キャンセルされたタスクをAwaitすると呼び出し側にもキャンセルが伝わる、と書かれています。

task側で完了でも中断でもSignalするevent（`defer`の中でSignal）を用意して、それをraceで待ちましょう。

状態の判定（CompletedやCanceledなど）と`task.Cancel()`は使えません。`task.Cancel`を呼ぶと、v43.00では3593、v44.10ではdigestに無いため3506になります。「終わったかどうか」は自分の`var`と`defer`で管理してください。止めたいタスクは、中の処理と停止用のeventを`race`に並べる形にします。

複数のタスクがすべて終わるのを待ちたいときは、syncの中でそれぞれをAwaitします。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

job_component<public> := class<final_super>(component):
    # 外から作業を止めたいときに Signal する
    StopEvent<public>:event() = event(){}
    # 作業が終わったら（完了でも中断でも）Signal される
    WorkerFinished<private>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        Finished := spawn{WorkerFinished.Await()}   # 先に待ち始める
        spawn{Worker()}
        Finished.Await()                             # task ではなく完了の event を待つ
        Print("作業が終わった")

    Worker()<suspends>:void =
        defer:
            WorkerFinished.Signal()   # キャンセルされても defer は走る
        WorkUntilStopped()

    # race は defer と別の関数に置く（Verse VM を使わないセッションでも defer が走る）
    WorkUntilStopped()<suspends>:void =
        race:
            StopEvent.Await()         # 外からの停止
            DoWork()

    DoWork()<suspends>:void =
        Sleep(5.0)
```
（型チェック済み・v44.10）

### 5. 状態の共有とサブスクライブ
複数のハンドラを登録したいときは、v43から`event`の`Subscribe`が使えます（→ [自前eventの待ち方](CustomEventsAndAwaitLoops.md)）。Book of Verseに出てくる`subscribable_event`は`<epic_internal>`なので使えません。

一度Signalしたら、後からAwaitしたタスクにもすぐに値を返すイベントは、v43.00のdigestにはありません。今は`var Done:logic`と`event`を組み合わせて自作します。

### 6. 通知が出ないまま終わる場合が無いかを確かめる
完了イベントを待つ側があるのに、リスポーンや撃破、強制移動でUIが消えて完了イベントが送られない、という形があります。こうなると、待つ側はずっと止まったままです。

イベントを待つコードは、閉じる以外の終わり方（中断や離脱）でも通知が出るか、タイムアウトがあるかを見直してください。

### 7. 同じイベントで複数の処理が動くと、順番はサブスクライブした順しだい
例えば、処理を予約しただけで「終わった」と返す関数があるとします。同じイベントで状態を切り替える別の処理が先に動くと、予約した処理は実行されないまま捨てられてしまいます。

受け付ける関数には「受け付けたら必ず完了する」というルールを決めて、インターフェースのコメントに書いておきましょう。方式がいくつかあるなら呼ぶ側に引数で選んでもらい、「処理の途中」という状態は受け付ける側に持たせます。

また、イベント中のように同時に1つしか動かしたくない状態のフラグは、最初の呼び出しの中で、待つ前に立ててください。`Sleep(0.0)`の後に立てると、その1フレームの間に別の処理が判定を通り抜けます（→ [同フレームの処理順とSleepの使い分け](FrameTimingAndSleep.md)の8）。

### 8. 続けて何度も変化するときは、`Subscribe`で受けて配列にためる
1つの処理の中で、状態が何度も続けて変わることがあります。`Await`からすぐ次の`Await`へ戻るだけのループなら、v44.10のセッションでは、続けて3回Signalしても3回とも届きました。ただ、知らせる処理の途中に`Sleep`などの別の待機が入ると、その間のSignalを取りこぼします（→ 1）。

そこで`event.Subscribe`で変化を配列にため、自前のイベントで待っているタスクを再開させて、順に知らせます。コールバックの中で直接知らせると、「状態を変えている最中」に判定が行われてしまいます。

## やりがちな失敗
Signalしてから応答側のAwaitを始める、1回のSignalで1つだけ再開するつもりでワークキューを組む（すべて再開します）。Awaitループの処理中に来る通知を当てにする、キャンセルされる可能性があるtaskを直接Awaitして、待っている側まで止まる、というのもよくある形です。

## 関連
- [CustomEventsAndAwaitLoops.md](CustomEventsAndAwaitLoops.md)
- [SpawnGenerationGuard.md](SpawnGenerationGuard.md)
- [FrameTimingAndSleep.md](FrameTimingAndSleep.md)
- [ConcurrencyRules.md](ConcurrencyRules.md)
