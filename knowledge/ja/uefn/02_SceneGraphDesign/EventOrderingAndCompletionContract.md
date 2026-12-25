# 通知の順序と「受け付けたら完了する」決まり（合図・待ち・確定判定）

> 要約: 同じ合図でダイアログと演出が重なる、キャラだけ置き去りになる、待っている処理が止まったまま、という順番の困りごとを防ぐ話です。
> 対象: UEFN v43.12

同じ合図（イベント）を複数のcomponentが受けるとき、どれが先に動くかは保証されません。順番はサブスクライブした順しだいです。

さらに、`Sleep(0.0)`（1フレーム待ち）を挟む処理と挟まない処理があると、状態が別々の順で変わります。`Await`で待つ側は、イベントが送られない終わり方があると永久に止まってしまいます。

## 防ぎ方

### 1. 同時に動かしたくない状態のフラグは、待ちに入る前に立てる
同じ合図で、演出とダイアログの両方が動くとします。演出の側が、spawnして`Sleep(0.0)`してから「カットシーン中」のフラグを立てると、ダイアログの側は同じ呼び出しの中で「カットシーン中でない」と判定して開きます。その結果、ダイアログと演出が重なります。

カットシーン中や移動中のように、ほかと同時に動かしたくない状態のフラグは、最初に起きる呼び出しの中で、待ちに入る前に立てましょう。呼び出し順はコードを追って確かめます。

#### 使用例: フラグを先に立てて、完了は必ず知らせる

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

cutscene_component<public> := class<final_super>(component):
    FinishedEvent<public>:event() = event(){}
    CancelEvent<private>:event() = event(){}

    var Playing<private>:logic = false

    IsPlaying<public>()<decides><reads>:void =
        Playing?

    TryStart<public>():logic =
        if (Playing?):
            false
        else:
            # 待ちに入る前に、呼び出しの中でフラグを立てる
            set Playing = true
            spawn{Play()}
            true

    Skip<public>():void =
        CancelEvent.Signal()

    Play<private>()<suspends>:void =
        defer:
            # 終わっても打ち切られても、必ず通る
            set Playing = false
            FinishedEvent.Signal()
        AwaitPlaybackEnd()

    # race は defer と別の関数に置く（Verse VM を使わないセッションでも defer が走る）
    AwaitPlaybackEnd<private>()<suspends>:void =
        race:
            Sleep(3.0)
            CancelEvent.Await()

    OnSimulate<override>()<suspends>:void =
        Started := TryStart()
        if (Started?):
            Sleep(1.0)
            if (IsPlaying[]):
                Print("dialog waits")

    OnEndSimulation<override>():void =
        # spawn した Play は component より長く残るので、ここで止める
        CancelEvent.Signal()
        (super:)OnEndSimulation()
```
（型チェック済み・v44.10）

`TryStart`は、戻った時点で`IsPlaying[]`が成功する状態にしてから返ります。`Skip`で打ち切っても`defer`でフラグが下りて`FinishedEvent`が出るので、待っている側は止まりません。

### 2. 「受け付けた」は必ず完了させる
「依頼を保留した」と覚えただけで成功を返すと、保留したまま捨てられることがあります。同じ合図で段階の切り替えが先に走ると、保留した依頼を実行する前にその段階が終わってしまうためです。

こういうときは「保留を後で実行する」という場当たりの補正をせず、呼ぶ側との決まりを作り直します。どう動かすかは呼ぶ側が選び、受け付けたら必ず最後まで終える、とinterfaceのコメントに書いてあげます。

同じ動作を直接起こしている箇所も、この入口を通すようにします。同じ合図で複数のsystemが動く場合は、順番がサブスクライブした順で変わる前提で決まりを書いてください。

### 3. 通知は、状態を変える前に出す
区画から退出するプレイヤーを別のチームへ移した後に、カメラや音楽の停止を呼ぶと止まりません。デバイスの「instigatorのチームだけに流す」対象から外れているためです。退出の通知は、先に送ってから移します。

全体に効くミックスは後から掛けたほうで上書きされるので、入る側を出る側より後に掛けます。

### 4. 合図は回数ではなく名前で見分ける
合図の回数でPhaseを進めると、合図の出ない場面があったときにPhaseがずれます。

Phaseごとに開始トリガーの参照（名前）を持たせます。2か所で出る合図は、「前にしか進まない」ようにしてあげます。

ちなみに、シーケンスのGameplay Eventキーの時刻は、v44.00の時点ではPythonやMCPから読めません（[05_Tooling_AIWorkflow/SequencerAndAnimationPython](../05_Tooling_AIWorkflow/SequencerAndAnimationPython.md)）。合図があるかどうかは、シーケンスのバインドをMCPで調べて確かめます。

### 5. 状態の変化はSubscribeでキューに積んで、順に報告する
報告を担当する処理が`Await`ループで1つずつ待つ形は、注意が必要です。全員分のIDを一度に付け外す、2種類のIDを続けて付ける、のように1つの処理で複数の状態IDを続けて変えるとき、報告の途中に`Sleep`などの別の待ちが入っていると、待ち直す前に出た`Signal`を取りこぼします。`Await`していない間に出た`Signal`は、後から`Await`しても届きません。

そこで、`event.Subscribe`（v43.00からlistenable）で差分をキューに積み、自作のイベントで待っている処理を再開させて報告します。受け手の中で直接報告すると、必須や禁止の状態IDを見る判定ルールが「状態IDを変えている処理の途中」で動いてしまうためです。

「ちょうどN個」の条件でNを入れ忘れるとすべての場合に反応してしまうので、起動ログで知らせてあげましょう。

### 6. 確定の判定は「時間待ち」でなく「フラグ」で行う
「撃破に見える通知」は、クラス変更やRespawnでも出ます。一定時間待って復帰したら撃破でない、と判定すると、短時間で復帰する本物の撃破まで無視してしまいます。

起こす側がリスポーンの直前にフラグを立てて、通知を受けたときに直前に立てたフラグがあるかで判定しましょう。判定は1つの確認用の部品にまとめて、複数のsystemで共用します。

### 7. 待つ側が永久に止まる終わり方がないか調べる
完了イベントを待つ側があるのに、リスポーン・撃破・強制移動でUIが消えると、完了イベントが送られず止まったままになります。レビューでは、閉じる以外の終わり方（中断・離脱）でも通知が出るか、タイムアウトがあるかを見てください。

同じ種類の点検項目には、途中参加は数え方が違って条件が早く達成されてしまう、検証用のフラグが残っている、があります。

Verse全体が止まる原因は、次の形を探せば機械的に確かめられます。

1. `Sleep` / `Await`も`break` / `return`もないloop
2. 待ちを通らない経路だけで回り続けるloop
3. 止まる処理が`if`の片方の分岐にしかないloop
4. 関数の自己再帰
5. scene_eventを「受けて送る」関係の循環
6. `Subscribe`の即時呼び出し

## やりがちな失敗
- 同時に動かしたくない状態のフラグを、`Sleep(0.0)`の後で立てる。
- 「保留を覚えただけ」で成功を返す。
- 合図の回数で段階を決める。
- 撃破や離脱の確定を、固定時間の待ちで判定する。
- 待つ側に、イベントが送られない終わり方を残す。

## 関連
- [サブスクライブとcancelableの管理](SubscriptionAndCancelables.md)
- [非同期処理の防御パターン](ConcurrencyGuards.md)
- [scene_eventの消費（OnReceiveの戻り値）規約](SceneEventConsumption.md)
