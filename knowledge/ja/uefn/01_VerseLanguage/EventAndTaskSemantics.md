# event と task の意味（Signal はキューされない）

> 要約: Signalしたはずなのに相手が起きない、というときのページです。`event(t)`は通知をためておく箱ではないので、誰もAwaitしていないときのSignalは消えます。応答を待つ書き方と、`task(t)`をAwaitするときの注意を紹介します（AwaitループとSubscribeは[CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)）。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント（節 1 の Signal の挙動は確認済み（v43.00）。節 6・8 は未検証、節 7 は片側だけ確認。項目ごとの内訳は「確認したこと」）

## よくある困りごと
「先にSignalして、相手が後からAwaitする」順番になると、通知は失われて、待っている側はずっと待ち続けます。Awaitループで処理をしている間（次のAwaitに戻る前）に来たSignalも、待っている人がいないので消えます。

また、1回のSignalでは、それまでにAwaitしていた全員が起きます。「1人だけ起こす」という使い方はできません。

### 1. Signalはためておかれない
誰もAwaitしていないときのSignalは捨てられます。取りこぼしてはいけない通知は、状態（変数）に記録してからSignalして、待つ側は起きたときに状態を読むようにしましょう。[CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)の4にある「実行中に来た要求は自然に無視される」は、この性質を利用しています。

`Signal`の最中に新しく`Await`したタスクは、そのSignalでは起きず、次のSignalまで待ちます。v43以降は、Subscribeしたコールバックも`signalable.Signal`の中で同期的に呼ばれるので、`Signal`の直後にはコールバックが書いた値が見えます。

1回の`event.Signal`は、それより前にAwaitしたタスクを全員、待った順に並行して再開します。各タスクは次の待ちまで走ってから、次のタスクに譲ります。Book of Verseには「1回のSignalで起きるのは1つ」という記述がありますが、digestと食い違うので、ここではdigestの方を採っています。

1人ずつ順番に処理させたい（ワークキュー）場合は、要求を配列に積んで、待っている1人が順に取り出す形にしてください。

待っている処理の中から、同じeventをもう一度Signalする作りは避けましょう（別のeventを経由して戻る場合も同じです）。残りの待ち手がどう扱われるかが読みにくく、Signalの連鎖でループする原因になります（この場合の動きは、UEFNではまだ確認していません）。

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

    # 先に待機を張ってから Signal する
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

「spawnした処理が呼び出し元より遅れて走る」ように見えるのは、最初の待機より後の部分の話です（→ [SpawnGenerationGuard](SpawnGenerationGuard.md)の4）。最初の待機より前は、同期的に走ります。

### 3. 送る側と受ける側の権限を型で分ける
`event(t)`は`awaitable(t)`と`signalable(t)`（v43以降は`listenable(t)`も）を実装しています。受ける側には`awaitable(t)`か`listenable(t)`、送る側には`signalable(t)`として渡してあげると、受ける側からSignalするような間違いは3506になります。どれも標準モジュールにある型なので、同じ名前を自分で宣言すると曖昧エラーになります。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Concurrency }

counter_component<public> := class<final_super>(component):
    # 外には出さない。渡す相手ごとに型で権限を絞る
    ValueChanged<private>:event(int) = event(int){}

    OnSimulate<override>()<suspends>:void =
        branch:
            Listen(ValueChanged)     # 消費側には awaitable(int) として渡す（Signal できない）
        Produce(ValueChanged)        # 生産側には signalable(int) として渡す（Await できない）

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

外に公開するイベントを、外からSignalできないようにしたいときは`MakeProxyListenable`を使います（→ [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)の3）。proxyのAwaitやSubscribeは、元のeventと同じタイミングで値を受け取ります。

### 4. `task(t)`
`task(t)`は`spawn`からしか手に入りません（`T:task(int) = spawn{Compute()}`）。1つのtaskは複数の場所からAwaitでき、完了すると先に待った順に再開します。完了した後のtaskにAwaitしても同じ値がすぐ返るので、何度呼んでも大丈夫です。

注意したいのは、キャンセルされる可能性があるtaskを直接Awaitしないことです。Book of Verseには、キャンセルされたタスクをAwaitすると呼び出し側にもキャンセルが伝わる、と書かれています。`task.Cancel`をユーザーのコードから呼べないので、UEFNで直接は試せていません。

念のため、task側で完了でも中断でもSignalするevent（`defer`の中でSignal）を用意して、それをraceで待ちましょう。

状態の判定（CompletedやCanceledなど）と`task.Cancel()`は`<epic_internal>`なので使えません。`task.Cancel`を呼ぶと3593になります。「終わったかどうか」は自分の`var`と`defer`で管理してください。止めたいタスクは、Awaitする処理と停止用のeventをraceさせる形にします。

複数のタスクを合流させたいときは、syncの中でそれぞれをAwaitします。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

job_component<public> := class<final_super>(component):
    # 外から作業を止めたいときに Signal する
    StopEvent<public>:event() = event(){}
    # 作業が終わったら（完了でも中断でも）Signal される
    WorkerFinished<private>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        Finished := spawn{WorkerFinished.Await()}   # 先に待機を張る
        spawn{Worker()}
        Finished.Await()                             # task ではなく完了の event を待つ
        Print("作業が終わった")

    Worker()<suspends>:void =
        defer:
            WorkerFinished.Signal()   # キャンセルされても defer は走る
        race:
            StopEvent.Await()         # 外からの停止
            DoWork()

    DoWork()<suspends>:void =
        Sleep(5.0)
```
（型チェック済み・v44.00）

### 5. 状態の共有と購読
複数のハンドラを登録したいときは、v43から`event`の`Subscribe`が使えます（→ [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)）。Book of Verseに出てくる`subscribable_event`は`<epic_internal>`なので使えません。

一度Signalしたら、後から来た待ち手もすぐに返すイベント（sticky型）は、v43.00のdigestにはありません。今は`var Done:logic`と`event`を組み合わせて自作します。

### 6. 「通知が出ないまま終わる道」が無いかを確かめる
完了イベントを待つ側があるのに、リスポーンや撃破、強制移動でUIが消えて完了イベントが送られない、という形があります。こうなると、待つ側はずっと止まったままです。

イベントを待つコードは、閉じる以外の終わり方（中断や離脱）でも通知が出るか、タイムアウトがあるかを見直してください。途中参加の人は数え方が違って条件が早く成立する、検証用のフラグが本番に残っている、なども同じように点検しておきたいところです。これはコードを読んで見つけた形で、実機ではまだ確認していません。

### 7. 同じ合図に複数の処理が走ると、順番は購読順しだい
「移動の段取りを組んだ」だけで「移動した」と返す入口があるとします。同じ合図で段階を切り替える別の購読者が走ると、段取りを実行する前に終わって、段取りが捨てられてしまいます。

入口には「受け付けたら必ず完了する」という約束を、インターフェースのコメントに書いておきましょう。そのまま移すのか、目的地で降ろすのかといった方式は呼ぶ側に引数で選んでもらい、入口の内側に「途中」の状態を持たせます。

また、イベント中のように排他にしたい状態の印は、最初の呼び出しの中で、待ちに入る前に付けてください。`Sleep(0.0)`の後に付けると、その1フレームの間に別の流れが判定を通り抜けます（→ [FrameTimingAndSleep](FrameTimingAndSleep.md)の8）。

### 8. 続けて何度も変化するときは、`Subscribe`で受けて列に積む
段階の切り替えで全員の識別子を付け外すような場面では、1つの処理の中で状態が何度も続けて変わります。報告係が`Await`ループで1つずつ待っていると、2回目以降のSignalを取りこぼすかもしれません（→ 1）。

そこで`event.Subscribe`で変化を列に積み、自前のイベントで待ち手を起こして順に報告します。受け取った中で直接報告すると、「状態を変えている最中」に判定が行われてしまいます。これは通知が抜ける可能性があると考えて選んだ設計で、実機で本当に抜けるところは確認していません。

## やりがちな失敗
Signalしてから応答側のAwaitを始める、1回のSignalで1人だけ起きるつもりでワークキューを組む（全員起きます）。Awaitループの処理中に来る通知を当てにする、キャンセルされる可能性があるtaskを直接Awaitして待ち手ごと固まる、というのもよくある形です。

## 確認したこと
- 公式ドキュメント: 誰も待っていないSignalが捨てられること、spawnが最初の待機まで同期的に走ること、型で権限を分ける形、`task(t)`の基本。
- digestの宣言: `Signal`中にAwaitしたタスクが次まで待つこと、コールバックが同期的に呼ばれること、待った順に再開すること。
- 確認済み（v43.00）: `Signal`の直後にコールバックが書いた値が見えること。`event()`をAwaitしている3つのtaskが、1回のSignalで全員再開すること。proxyが元のeventと同じタイミングで値を受け取ること。
- ビルドで確認（v43.00）: `task.Cancel`を呼ぶと3593になること。
- 片側だけ確認: 7の順番の問題（ログの時刻で順序を確認）。
- 未検証: 1の再Signalする作りの扱い、キャンセルされたtaskをAwaitした場合（v43.00）、6の終了経路（実機では未確認）、8の取りこぼし。

## 関連
- [CustomEventsAndAwaitLoops.md](CustomEventsAndAwaitLoops.md)
- [SpawnGenerationGuard.md](SpawnGenerationGuard.md)
- [FrameTimingAndSleep.md](FrameTimingAndSleep.md)
- [ConcurrencyRules.md](ConcurrencyRules.md)
