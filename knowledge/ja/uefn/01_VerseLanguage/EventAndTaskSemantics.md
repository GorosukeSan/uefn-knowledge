# event と task の意味（Signal はキューされない）

> 要約: 基本の `event(t)` は待ち合わせであってメールボックスではない。Await している者がいない時点の Signal は消える。応答を待つなら、Signal より先に待機を張る（spawn は最初の待機までその場で走る）。`task(t)` は spawn でだけ得られ、Await は結果をキャッシュする。キャンセルされうる task は直接 Await しない。自前の event で通知を組むときに参照する（Await ループと v43 の Subscribe は [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)）。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント（節 1 の Signal の挙動は確認済み（v43.00）。節 6・8 は未検証、節 7 は片側だけ確認。項目ごとに印を付けた）

## 問題 / 背景
- 「Signal してから相手が Await する」順になると、通知は失われ、待ち手は永久に待つ。
- 1回の Signal では、それまでに Await していた待ち手が全員起きる（下の 1）。「1人だけ起こす」用途には使えない。
- Await ループの処理中（次の Await に戻る前）に来た Signal も、待ち手がいないので消える。

## 解決策

### 1. Signal はキューされない
- Await している者がいない時点の Signal は破棄される（公式ドキュメント）。
- Await ループで処理中に来た Signal は失われる。取りこぼしてはいけない通知は、状態（変数）に記録してから Signal し、待ち手は起きたときに状態を読む（→ [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md) の 4「実行中に来た要求は自然に無視される」は、この性質を利用している）。
- `Signal` の最中に新しく `Await` したタスクは、その Signal では起きず、次の Signal まで待つ（digest の宣言）。
- v43 以降は、Subscribe したコールバックも `Signal` の中で**同期的に**呼ばれる（digest の `signalable.Signal` の説明）。`Signal` の直後に、コールバックが書いた値が見える（確認済み（v43.00））。
- 1回の Signal は、**その Signal より前に Await したタスクを全員**、待った順に並行に再開する。各タスクは次の待ちまで走ってから次に譲る（v43 の digest の `event.Signal` の説明）。確認済み（v43.00）: `event()` を Await している 3 つの task が、Signal 1 回で全員再開した。
  - Book of Verse には「1回の Signal で起きるのは1つ」という記述があるが、digest と食い違うので採らない（情報の優先順位: digest ＞ 公式ドキュメント）。
  - 1人ずつ順番に処理させたい（ワークキュー）なら、event ではなく、要求を配列に積んで1つの待ち手が順に取り出す形にする。
- 待ち手の処理の中から同じ event を再び Signal する（別の event を経由して戻る場合も含む）作りは、外側の Signal の残りの待ち手の扱いが読みにくい（未検証）。Signal の連鎖でループする作りを避ける。

### 2. 応答を待つときは先に待機を張る（公式ドキュメント）
spawn の本体は最初の中断点まで**その場で**（呼び出し元が先に進む前に）実行されるので、`spawn{Reply.Await()}` を先に書けば、Request を Signal する前に待機が張られている。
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
- 実際のプロジェクトで「spawn した処理が呼び出し元より遅れて走る」と見えたのは、spawn した処理の最初の待機より後の部分のこと（→ [SpawnGenerationGuard](SpawnGenerationGuard.md) の 4）。最初の待機より前は同期的に走る。

### 3. 生産側と消費側の権限を型で分ける（公式ドキュメント）
`event(t)` は `awaitable(t)` と `signalable(t)`（v43 以降は `listenable(t)` も）を実装している。消費側には `awaitable(t)` / `listenable(t)`、生産側には `signalable(t)` として渡すと、誤った操作（消費側からの Signal）が 3506 になる。どれも標準モジュールにあるので、同名を自分で宣言すると曖昧エラーになる。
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
- `awaitable` は `/Verse.org/Concurrency` にあるので、その using が要る。
外部に公開するイベントを Signal できなくするには `MakeProxyListenable`（v43 → [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md) の 3）。proxy の Await / Subscribe は元の event と同じタイミングで値を受け取る（確認済み（v43.00））。

### 4. `task(t)`（公式ドキュメント）
- `task(t)` を得られるのは `spawn` だけ（`T:task(int) = spawn{Compute()}`）。
- 1つの task を複数箇所から Await でき、完了すると先に待った順に再開する。完了済みの task に Await しても同じ値がすぐ返るので、何度呼んでもよい。
- **キャンセルされうる task は直接 Await しない。** Book of Verse は「キャンセルされたタスクを Await すると呼び出し側にもキャンセルが伝わる」と書いているが、`task.Cancel` をユーザーのコードから呼べないため（下記）この形は UEFN で直接は試せず、未検証（v43.00）。念のため、task の側で完了・中断の両方で Signal する event（`defer` の中で Signal）を用意し、それを race で待つ。
- 状態の判定（Completed / Canceled など）と `task.Cancel()` は `<epic_internal>` でユーザーは使えない。v43.00 で `task.Cancel` を呼ぶと 3593 になる（ビルドで確認（v43.00））。「終わったか」は自分の `var` と `defer` で管理する。止めたいタスクは、Await する枝と停止 event の枝を race させる構造にする。
- 複数のタスクを合流させるときは sync の中でそれぞれを Await する。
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

### 5. 状態の共有・購読
- 複数ハンドラの登録は、v43 から `event` 自体の `Subscribe` でできる（→ [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)）。Book of Verse の `subscribable_event` は `<epic_internal>` で使えない。
- 一度 Signal されたら後から来た待ち手も即座に返すイベント（sticky 型）は、v43.00 の digest には無い。今は `var Done:logic` ＋ `event` で自作する。

### 6. `Await` する側に「通知が出ない終了経路」が無いかを確かめる（未検証。コードを読んで見つけた形で、実機では未確認）
- 完了イベントを待つ側がある一方で、リスポーン・撃破・強制移動などで UI が消えると完了イベントが送られず、待つ側が永久に止まる、という形がある。イベントを待つコードは、(a) 閉じる以外の終了経路（中断・離脱）でも通知が出るか、(b) タイムアウトがあるかをレビューする。
- 同じ種類の点検項目: 途中参加の人は数え方が違い条件が早く成立する、検証用のフラグが本番に残っている。

### 7. 同じ合図に複数の処理が走るときは、順序が購読順しだいで変わる（片側だけ確認。ログの時刻で順序を確かめた）
- 「移す段取りを組んだ」だけで「移した」と返す入口は、同じ合図で別の購読者（段階の切り替え）が走ると、段取りを実行する前に終わって段取りが捨てられる。入口には「受け付けたら必ず完了する」を契約として書く（インターフェースのコメントに明記）。呼ぶ側が選ぶ方式（そのまま移す／目的地で降ろす等）を引数にし、入口の内側に「途中」の状態を持たせる。
- 排他にしたい状態の印（イベント中など）は、最初に起きる呼び出しの中で、待ちに入る前に付ける。`Sleep(0.0)` の後に付けると、その 1 フレームの間に別の流れが判定を通り抜ける（→ [FrameTimingAndSleep](FrameTimingAndSleep.md) の 8）。

### 8. 1 回の Signal で複数の変化が起きるときは、`Subscribe` で受けて自前の列に積む（未検証。抜けうると判断した設計。実機で抜けたかは確かめていない）
- 1 つの処理の中で何個もの状態を続けて変える箇所（段階切り替えで全員の識別子を付け外す、区画の識別子と所属を続けて付ける等）では、報告係が `Await` ループで 1 つずつ待つと 2 回目以降の Signal を取りこぼす恐れがある（→ 1）。
- `event.Subscribe`（v43.00 から listenable）で差分を列に積み、自前のイベントで待ち手を起こして順に報告する。受け手の中で直接報告すると、判定が「状態を変えている最中」に行われてしまう。

## アンチパターン
- Signal してから、応答側の Await を開始する。
- 1回の Signal で「1人だけ起きる」前提でワークキューを組む（全員起きる）。
- Await ループの処理中に来る通知を前提にした設計（取りこぼす）。
- キャンセルされうる task を直接 Await して、待ち手ごと固まる。

## 関連
- [CustomEventsAndAwaitLoops.md](CustomEventsAndAwaitLoops.md)
- [SpawnGenerationGuard.md](SpawnGenerationGuard.md)
- [FrameTimingAndSleep.md](FrameTimingAndSleep.md)
- [ConcurrencyRules.md](ConcurrencyRules.md)
