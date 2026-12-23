# 起点 component ＋ 子孫 Action / 公開イベントによるプラグイン型拡張

> 要約: 報酬や演出を足すたびに、あちこちの機能へ呼び出しを書き足している、という場合に、起点を置いて処理を後付けする形を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計パターン。API 名は v43.00 の digest の宣言と照合した）

報酬・分析・ミッション・演出のたびに各機能へ呼び出しを足していくと、機能同士のつながりがどんどん増えます。

そこで、スケジュール・インタラクト・報酬ハブ・出来事の受け口といった「起点」を1つ置きます。処理は、子孫のAction componentか、他のManagerの公開イベントを購読するプラグインに任せる形です。既存の機能を直さずに、演出や報酬やミッションを増やせます。

なお、`ReceiveStateChanged`・`ReceiveUpdate`・`ApplyCurrent`・`SubmitAnalytics`・Router・Dispatchingフラグといった名前は自作のものです。この形の例として書いています。公式のAPIではありません。

## 組み立て方

### 1. 起点から子孫のActionへ（スケジュールの例）
抽象のスケジュール基底（単発、間隔で繰り返し、開始日基準で繰り返し、の派生）を用意します。一定間隔で状態（NotStarted / Ongoing / WaitingForNext / Ended）を計算します。状態が変わったときだけ、子孫のAction基底componentたちへ`ReceiveStateChanged(Old, New, Schedule)`を送ります。

毎ティックの更新が必要なActionには`ReceiveUpdate`も送ります。テレポート・シーケンス再生・HUD・ミュート・看板の表示は、Actionを子に付けるだけで増やせます。親スケジュールの参照（`?entity`）で時刻を引き継いで、前倒しで開始することもできます。

ループはスケジュールごとに持たせないでください。世界に1つの時計componentが整数秒の境目に合わせて起き、全スケジュールを`Evaluate(T)`で評価して、状態が変わったものだけに知らせます（詳しくは[RealTimeClockAndSchedule](RealTimeClockAndSchedule.md)）。

スケジュールごとの`Sleep(1.0)`ループと、開始の乱数ずらしは避けましょう。スケジュールの数だけ起きる回数が増えて、並べた数字が同じ秒に切り替わらなくなります。

途中参加があるサーバーでも、経過時間（Elapsed）付きの開始通知で、シーケンスを途中から再生します。Actionには状態変化の受け口のほかに、途中参加や時刻ジャンプ用の`ApplyCurrent(Snapshot)`を持たせて、何度呼んでも大丈夫にしておきます。

ラウンドの境目ではデバイスが初期状態に戻るので、覚えている状態をいったん忘れて、送り直させます。デバッグ用の時刻オフセット（「開始N分前にする」API）は、時計componentが1か所で持ってください。スケジュールごとに持つと、横に並ぶものがずれます。

### 2. 起点から子孫のActionへ（インタラクトや購入の例）
interactableの派生を起点にします。条件（購入済みかなど）を満たした人に対して、子孫のActionたちの`OnInteract(Agent)`を呼ぶ形です。ActionはPrintやテレポートなどを、子のcomponentとして足すだけです。

気を付けたいのは、v43.00の破壊的変更です。basic_interactableの`OnStarted` / StartedEventは、v42までは長押しの完了時に呼ばれていました。v43からは長押しの開始時に呼ばれます。完了時の処理をStarted系に書いている場合は、`SucceededEvent`へ移してください。

#### 使用例: 起点と子孫のAction

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

reward_action_base<public> := class<abstract><final_super>(component):
    OnInteract<public>(Agent:agent):void = {}

reward_message_action<public> := class<final_super>(reward_action_base):
    @editable
    Text<public>:string = "reward"

    OnInteract<override>(Agent:agent):void =
        Print(Text)

# interactable と同じ entity に付ける起点。処理は子の entity の Action が担う
reward_root_component<public> := class<final_super>(component):
    var Subscriptions<private>:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Interactable := Entity.GetComponent[interactable_component]):
            set Subscriptions = array{Interactable.SucceededEvent.Subscribe(OnSucceeded)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnSucceeded<private>(Agent:agent):void =
        for (Action : Entity.FindDescendantComponents(reward_action_base)):
            Action.OnInteract(Agent)
```
（型チェック済み・v44.10）

起点は「成功した」を配るだけで、何をするかは知りません。演出を足すときは、子entityを作って`reward_action_base`の派生を付けるだけです。型チェックまでで、UEFNでは動かしていません。

### 3. 出来事の受け口を1つにする（ハブ）
各機能は、「何が起きたか」を`<castable>`キー（[EditableDesign](EditableDesign.md)の2）で受け口に報告するだけです。

受け口はワールドに1つ置きます。子孫のルールentity（キー・送り元の前方一致・Required / Disallowedの状態・スコープ付きカウンタ・回数のしきい値）で判定して、同じentityの効果componentを動かします。

報告の途中で次の報告が連鎖する場合は、QueueとDispatchingフラグで再入を防ぎます。1回の報告で処理する数に上限を付けて、無限の連鎖は打ち切りましょう。

分析の送信も同じ形です。機能は`SubmitAnalytics(Agent, Key)`を呼ぶだけで、同じentityのRouterが、キーをキャストできるかで送信先を選びます。送り元のentityを見て、誤って受け取らないようにします。

### 4. Managerが公開イベントを出し、プラグインが購読する
各Managerは、`event(tuple(player, id))`を公開する決まりにします。購入、ポイントの増減、タスクの開始と完了などです。

ミッション管理は、`@editable Missions:[]mission_base`（抽象クラスの配列）を持ちます。`race`で、全ミッションの`Run()`と完了通知を並行して回します。

各ミッションは、他のManagerの公開イベントをAwaitして、進捗を増やすだけです。他の機能の側は直さなくて済みます。

## やりがちな失敗
各機能が、報酬・分析・ミッションを直接呼んでしまうことです。状態が変わっていないのに、毎ティック全部のActionへ状態変化を送るのも避けてください。

## 確認したこと
- 未検証: このページは設計パターンです。API名はv43.00のdigestの宣言と照合しています。
- 2の呼ばれるタイミングの変更は、v43.00のリリースノートの内容です。

## 関連
- [RealTimeClockAndSchedule](RealTimeClockAndSchedule.md)
- [EditableDesign](EditableDesign.md)
- [SceneEventRouting](SceneEventRouting.md)
