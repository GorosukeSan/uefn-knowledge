# scene_event の消費（OnReceive の戻り値）規約

> 要約: HUDが反応したりしなかったり、子の後片付けが呼ばれなかったりする原因になりやすい、`OnReceive`の戻り値の話です。`true`を返すとイベントがどこで止まるのかと、揃えておきたい決まりを紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 確認済み（v43.00）

## trueを返すと何が起きるのか

`OnReceive(SceneEvent):logic`が`true`を返すと、イベントはそこから先へ進まなくなります。SendDownなら子孫、SendUpなら祖先に届きません。

ただし、**同じentityの残りのcomponentには届きます。止まるのは次のentity（子entity）からです。**

たとえば、同じentityにAとBを置いて（どちらも`true`を返す）、子entityにもう1つ置いて`SendDown`します。するとA、Bの順に両方へ届き、子entityのcomponentには届きませんでした。このときの`SendDown`の戻り値はtrueです。`OnReceive`のコメントの「次のentityへの伝播を止める」という説明とも一致します。

「同じentityのHUDが表示されたりされなかったりした」という過去の報告もありました。こちらは、HUDが子entityにあったか、別の原因だったと考えられます。

もう一つ大事なのが、**同じentityのcomponentが呼ばれる順番は決まっていない**ことです。消費するcomponentがあると、他の受け手が受け取れるかは順番次第になります。

## 実際に起きた例

機能Aの開始イベントを本体のcomponentが消費していて、同じentityのHUDが表示されたりされなかったりしました。こちらは原因が確定していません。

強制テレポートの通知を途中のcomponentが消費してしまい、子のHUDやカメラが後片付けされなかったこともあります。後から、退出の通知を明示的に送る補修が必要になりました。

同じ親の下のWidget2つに「閉じる」イベントをSendDownした例もあります。先に受けた方が消費して、もう片方が閉じませんでした。2つが別々の子entityにあると、こうなります。

ほかに、参加の通知が途中で消費されて届かず、`PlayerAddedEvent`を直接購読する形に変えた機能もあります。

## 揃えておきたい決まり

### 1. 既定はfalse（通過）

```verse
# 断片
OnReceive<override>(SceneEvent:scene_event):logic =
    if (Started := game_started_event[SceneEvent]):
        HandleStarted(Started)
    false   # 全体配信イベントは消費しない
```

普通の反応するcomponentは、すべて`false`を返します。こうしておけば、並べた反応の全員に届きます。

### 2. 消費してよいのは「宛先が1つの個別操作」だけ

参加、退出、リスポーン、強制移動、結果、開始、終了のような全員に配るイベントは、**消費してはいけません**。イベント型の定義に、「消費しないこと」とコメントを書いておきましょう。

逆に、入れ子の構造で**上位に拾わせたくない**場合は、子の側で明示的に`true`を返します。子Volumeの入退場を、範囲全体を見ている親componentに拾わせたくない、といった場面です。これは意図した例外として、コメントに残します。

### 2b. 型を確かめてから消費する

種類を見ずに`true`を返すと、自分が知らない種類のイベントまで飲み込んでしまいます。`true`を返すのは、自分が宛先のイベント型にキャストできたときだけにしてください。

### 2c. 「誰も処理しなかった」を送り手が検知する

`SendDown`は`logic`を返していて、誰かが消費すればtrueになります。宛先が1つの個別操作なら、受け手が消費する前提にして、falseの場合はデフォルトの処理に回せます。

```verse
# 断片
Handled := Entity.SendDown(request_event{})
if (Handled?):
    OnHandledByDescendant()
else:
    HandleWithDefault()   # 子孫に処理する者がいなかった
```

`SendUp`も、digest（v44.00）の説明では「誰かが消費したらtrue」を返します。こちらは説明だけで、実機では確かめていません。

#### 使用例: 通知は通して、個別の依頼だけ消費する

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 全員に配る通知。消費しない
round_started_event := class(scene_event):
    RoundNumber:int = 1

# 宛先が 1 つの個別操作。受けた component が消費する
open_door_request_event := class(scene_event):
    Requester:string = ""

door_receiver_component := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Started := round_started_event[SceneEvent]):
            Print("door: round {Started.RoundNumber}")
            return false
        if (Request := open_door_request_event[SceneEvent]):
            Print("door: opened for {Request.Requester}")
            return true
        false

door_sender_component := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Sleep(1.0)
        Entity.SendDown(round_started_event{RoundNumber := 1})
        Handled := Entity.SendDown(open_door_request_event{Requester := "sender"})
        if (Handled?):
            Print("sender: handled")
        else:
            Print("sender: nobody handled it")
```

2つのcomponentを同じentityに付けると、そのまま動きを追える形です。ラウンド開始は`false`で通し、扉を開ける依頼だけ型を確かめて`true`を返します。送り手は`SendDown`の戻り値を見て、受け手がいなかった場合を分けています。

### 3. 順序に依存する処理は専用イベントに分ける

「本体の準備ができた後でHUDを出す」のように順番が必要な場合は、同じイベントを取り合わないようにします。本体が処理した後に、setupやcleanup用の**別の専用イベント**をSendDownします。

### 4. OnReceiveでは待たない

`OnReceive`はsuspendsではありません。ここでは条件を確かめて`event.Signal()`するだけにして、待つ処理は`OnSimulate`側に書きます（[ComponentLifecycle](ComponentLifecycle.md)）。

## やりがちな失敗

「自分が処理したから」という理由で、全体に配るイベントへ`true`を返さないようにしましょう。型を確かめずに`true`を返すのも、知らない種類のイベントを飲み込みます。

同じentityに複数の受け手を置いて、componentの評価順に期待するのも危険です。もう一つ、子Volumeが閉じている（無効な）間にイベントを素通しすると、親の範囲判定が誤って反応してしまいます。

## 確認したこと
- 確認済み（v43.00）: `true`を返しても同じentityのcomponentには届き、子entityには届かないこと。そのとき`SendDown`の戻り値がtrueだったこと。
- digestの説明が元（実機では未確認）: `SendUp`も誰かが消費するとtrueを返すこと。
- 原因は未確定: HUDが表示されたりされなかったりした例。

## 関連
- [SceneEventRouting](SceneEventRouting.md)
- [ComponentLifecycle](ComponentLifecycle.md)
- [EventOrderingAndCompletionContract](EventOrderingAndCompletionContract.md)
